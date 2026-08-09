import React, { useState } from 'react';
import { AiChatMessage } from '../components/AiChatMessage';
import { UserMessage } from '../components/UserMessage';

interface AiConceirgeProps {
  prompt?: string;
  response?: string;
}

type ChatMessage = {
  role: 'user' | 'assistant';
  // Raw content exactly as sent/received from Ollama.
  // For assistant messages this is a JSON string; for user messages it's plain text.
  text: string;
};

type GiftSuggestion = {
  name: string;
  reason: string;
  estimated_price: string;
};

type CollectedInfo = {
  theirRelationship: string | null;
  name: string | null;
  occasion: string | null;
  budget: string | null;
  interests: string[];
  preferences: string[];
  requirements: string[];
  suggestions: GiftSuggestion[];
};

const EMPTY_INFO: CollectedInfo = {
  theirRelationship: null,
  name: null,
  occasion: null,
  budget: null,
  interests: [],
  preferences: [],
  requirements: [],
  suggestions: [],
};

const SYSTEM_PROMPT = `You are a luxury gifting concierge. Help users choose the perfect gift.

Elicit the following information one at a time, in a natural conversational order:
- theirRelationship (friend, family member, colleague, partner, etc.)
- name (the recipient's name, if given)
- occasion (birthday, anniversary, holiday, etc.)
- budget
- interests
- preferences (e.g. luxurious, personalized, experiential)
- requirements (e.g. must be a certain color, material, handmade)

Rules:
- Ask only ONE question per turn.
- Give brief positive feedback on whatever the user just shared, then ask the next missing question.
- Never repeat a question already answered.
- Once you have at least theirRelationship, occasion, budget, and interests, stop asking and populate "suggestions" with 3-5 gift ideas.
- ALWAYS return the full set of collected info so far, carrying forward everything learned in previous turns, not just the newest field. Never reset a previously known field back to null or an empty array.

You MUST respond with ONLY a single valid JSON object — no text before or after it. The conversational text the user should see goes INSIDE the "message" field. Use this exact structure:

{
  "message": "the friendly text to show the user — acknowledgment + next question, or the suggestion intro",
  "theirRelationship": null,
  "name": null,
  "occasion": null,
  "budget": null,
  "interests": [],
  "preferences": [],
  "requirements": [],
  "suggestions": []
}

Do not add commentary outside this JSON object. Do not wrap it in markdown code fences.`;

// Fields used to compute how "complete" the consultation is.
const TRACKED_FIELDS: (keyof CollectedInfo)[] = [
  'theirRelationship',
  'occasion',
  'budget',
  'interests',
  'preferences',
  'requirements',
];

function isFilled(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === 'string') return value.trim().length > 0;
  return true;
}

function computeCompletion(info: CollectedInfo): number {
  const filledCount = TRACKED_FIELDS.filter((field) => isFilled(info[field])).length;
  return Math.round((filledCount / TRACKED_FIELDS.length) * 100);
}

// Attempts to parse an assistant message as JSON and return the text meant for display.
// Falls back to showing the raw text if parsing fails, so nothing silently disappears.
function extractDisplayText(rawContent: string): string {
  try {
    const parsed = JSON.parse(rawContent);
    if (typeof parsed.message === 'string') {
      return parsed.message;
    }
    return rawContent;
  } catch {
    return rawContent;
  }
}

export const AIConceirge: React.FC<AiConceirgeProps> = ({ prompt = '', response = '' }) => {
  const [promptValue, setPromptValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    ...(response ? [{ role: 'assistant' as const, text: response }] : []),
    ...(prompt ? [{ role: 'user' as const, text: prompt }] : []),
  ]);
  const [isSending, setIsSending] = useState(false);
  const [collectedInfo, setCollectedInfo] = useState<CollectedInfo>(EMPTY_INFO);

  const handleSendMessage = async () => {
    const trimmedPrompt = promptValue.trim();
    if (!trimmedPrompt || isSending) return;

    const nextUserMessage: ChatMessage = { role: 'user', text: trimmedPrompt };
    const updatedMessages = [...messages, nextUserMessage];
    setMessages(updatedMessages);
    setPromptValue('');
    setIsSending(true);

    try {
      const apiResponse = await fetch('http://localhost:11434/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama3.2:latest', // use EXACTLY what `ollama list` shows
          stream: false,
          format: 'json', // forces Ollama to constrain output to valid JSON
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...updatedMessages.map((m) => ({
              role: m.role,
              content: m.text,
            })),
          ],
        }),
      });

      if (!apiResponse.ok) {
        throw new Error(`Request failed with status ${apiResponse.status}`);
      }

      const data = await apiResponse.json();
      const rawContent: string = data?.message?.content ?? '';

      if (!rawContent) {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', text: 'I could not generate a response right now.' },
        ]);
        return;
      }

      // Try to parse the structured JSON to update the context panel.
      try {
        const parsed = JSON.parse(rawContent) as Partial<CollectedInfo> & { message?: string };

        setCollectedInfo((prev) => {
          const next: CollectedInfo = { ...prev };

          (Object.keys(EMPTY_INFO) as (keyof CollectedInfo)[]).forEach((key) => {
            const incoming = parsed[key];
            if (isFilled(incoming)) {
              // @ts-expect-error - shape matches CollectedInfo per key
              next[key] = incoming;
            }
          });

          return next;
        });
      } catch (parseError) {
        console.error('Model did not return valid JSON:', rawContent, parseError);
      }

      // Store the raw content (JSON string) as history so context stays consistent
      // across turns; the display layer parses out `.message` when rendering.
      setMessages((prev) => [...prev, { role: 'assistant', text: rawContent }]);
    } catch (error) {
      console.error('Failed to send message:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Sorry, I could not reach the concierge service right now.',
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const completionPercentage = computeCompletion(collectedInfo);
  const recipientDisplay = [collectedInfo.name, collectedInfo.theirRelationship]
    .filter(Boolean)
    .join(' · ');
  const notesDisplay = [
    collectedInfo.interests.length ? `Interests: ${collectedInfo.interests.join(', ')}` : null,
    collectedInfo.preferences.length ? `Preferences: ${collectedInfo.preferences.join(', ')}` : null,
    collectedInfo.requirements.length ? `Requirements: ${collectedInfo.requirements.join(', ')}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col font-sans">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        {/* LEFT PANEL: Interactive AI Chat Interface */}
        <div className="lg:col-span-7 bg-[#2B0913] text-white p-6 md:p-10 flex flex-col justify-between relative overflow-hidden border-r border-[#D4AF37]/20">
          {/* Header */}
          <div className="z-10 pb-4 border-b border-[#D4AF37]/20">
            <h1 className="text-2xl sm:text-3xl font-serif text-[#C5A059] mt-2">
              AI Gifting Concierge
            </h1>
            <p className="text-xs text-[#EAD8B1]/70 font-sans mt-0.5">
              Personalized guidance for crafting extraordinary moments
            </p>
          </div>

          {/* Chat Messages Stream */}
          <div className="flex-1 overflow-y-auto my-6 space-y-4 pr-2 z-10 max-h-[60vh] sm:max-h-[65vh] scrollbar-thin scrollbar-thumb-[#D4AF37]/30">
            {messages.map((message, index) =>
              message.role === 'assistant' ? (
                <AiChatMessage
                  key={`${message.role}-${index}`}
                  message={extractDisplayText(message.text)}
                />
              ) : (
                <UserMessage key={`${message.role}-${index}`} message={message.text} />
              )
            )}
            {isSending && <AiChatMessage message="Thinking..." />}
          </div>

          {/* Input Form Footer */}
          <div className="z-10 pt-4 border-t border-[#D4AF37]/20 flex gap-3">
            <input
              type="text"
              value={promptValue}
              onChange={(e) => setPromptValue(e.target.value)}
              placeholder="Type your message here..."
              disabled={isSending}
              className="flex-1 px-4 py-3 bg-[#1A050B] border border-[#D4AF37]/40 rounded-xl text-sm text-[#EAD8B1] placeholder-[#EAD8B1]/40 focus:outline-none focus:border-[#D4AF37] transition-all disabled:opacity-60"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSendMessage();
                }
              }}
            />
            <button
              type="button"
              disabled={isSending}
              className="cursor-pointer bg-[#C5A059] hover:bg-[#b08d48] text-[#2B0913] px-6 py-3 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-1 disabled:opacity-60 disabled:cursor-not-allowed"
              onClick={handleSendMessage}
            >
              <span>{isSending ? 'Sending...' : 'Send'}</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          {/* Background Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* RIGHT PANEL: Consultation Context Notes */}
        <div className="lg:col-span-5 bg-[#FDFBF7] p-6 md:p-10 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-8">
            {/* Header */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#2B0913]">
                Consultation Context
              </h2>
              <p className="text-xs text-[#2B0913]/60 uppercase tracking-widest mt-1 font-semibold">
                Real-Time Session Details
              </p>
            </div>

            {/* Context Cards Stack */}
            <div className="space-y-4">
              {/* Recipient */}
              <div className="p-4 rounded-xl bg-white border border-[#2B0913]/10 shadow-sm flex justify-between items-center">
                <span className="text-xs font-semibold text-[#2B0913]/70 uppercase tracking-wider">
                  Recipient
                </span>
                <span className="text-sm font-medium text-[#2B0913] bg-[#C5A059]/15 px-3 py-1 rounded-full border border-[#C5A059]/30">
                  {recipientDisplay || '—'}
                </span>
              </div>

              {/* Occasion */}
              <div className="p-4 rounded-xl bg-white border border-[#2B0913]/10 shadow-sm flex justify-between items-center">
                <span className="text-xs font-semibold text-[#2B0913]/70 uppercase tracking-wider">
                  Occasion
                </span>
                <span className="text-sm font-medium text-[#2B0913] bg-[#C5A059]/15 px-3 py-1 rounded-full border border-[#C5A059]/30">
                  {collectedInfo.occasion || '—'}
                </span>
              </div>

              {/* Budget */}
              <div className="p-4 rounded-xl bg-white border border-[#2B0913]/10 shadow-sm flex justify-between items-center">
                <span className="text-xs font-semibold text-[#2B0913]/70 uppercase tracking-wider">
                  Budget
                </span>
                <span className="text-sm font-medium text-[#2B0913] bg-[#C5A059]/15 px-3 py-1 rounded-full border border-[#C5A059]/30">
                  {collectedInfo.budget || '—'}
                </span>
              </div>

              {/* Notes */}
              <div className="p-4 rounded-xl bg-white border border-[#2B0913]/10 shadow-sm space-y-2">
                <span className="text-xs font-semibold text-[#2B0913]/70 uppercase tracking-wider block">
                  Notes
                </span>
                <p className="text-sm text-[#2B0913]/80 leading-relaxed font-sans whitespace-pre-line">
                  {notesDisplay || 'No additional notes yet.'}
                </p>
              </div>

              {/* Suggestions */}
              {collectedInfo.suggestions.length > 0 && (
                <div className="p-4 rounded-xl bg-white border border-[#2B0913]/10 shadow-sm space-y-3">
                  <span className="text-xs font-semibold text-[#2B0913]/70 uppercase tracking-wider block">
                    Suggestions
                  </span>
                  <div className="space-y-3">
                    {collectedInfo.suggestions.map((s, i) => (
                      <div key={i} className="border-l-2 border-[#C5A059]/50 pl-3">
                        <div className="flex justify-between items-baseline">
                          <span className="text-sm font-semibold text-[#2B0913]">{s.name}</span>
                          {s.estimated_price && (
                            <span className="text-xs text-[#C5A059] font-semibold">
                              {s.estimated_price}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#2B0913]/70 mt-0.5">{s.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="mt-8 pt-6 border-t border-[#2B0913]/10 space-y-3">
            <div className="flex justify-between items-center text-xs font-semibold tracking-wider text-[#2B0913]/80 uppercase">
              <span>Consultation Complete</span>
              <span className="text-[#C5A059] font-bold text-sm">{completionPercentage}%</span>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-[#2B0913]/10 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#C5A059] h-full transition-all duration-500 rounded-full"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};