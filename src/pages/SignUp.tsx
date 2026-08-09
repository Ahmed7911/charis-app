import React from 'react';
export const SignUp: React.FC = () => {
  return (
    <div className="min-h-screen bg-charis-plain-light flex flex-col font-sans">
      {/* Main Container Grid (Split View) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        
        {/* LEFT PANEL: Deep Burgundy Brand Section */}
        <div className="lg:col-span-7 bg-[#2B0913] text-white p-8 md:p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden">
          
         

          {/* Hero Content Area */}
          <div className="my-auto py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center z-10">
            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-wide text-[#C5A059] leading-tight">
                UNVEIL MEANING.<br />
                THE ART OF<br />
                LUXURY GIFTING.
              </h1>
              <p className="text-sm text-[#EAD8B1]/70 leading-relaxed font-sans max-w-sm">
                Access your personalized concierge service. We transform thoughtful gestures into extraordinary memories.
              </p>
            </div>

            {/* Luxury Gift Illustration */}
            <div className="relative flex justify-center items-center">
              <img
                src="https://images.unsplash.com/photo-1512909006721-3d6018887383?q=80&w=1000&auto=format&fit=crop](https://images.unsplash.com/photo-1512909006721-3d6018887383?q=80&w=1000&auto=format&fit=crop"
                alt="Luxury Gifts Illustration"
                className="w-full max-w-md object-cover rounded-2xl opacity-90 mix-blend-screen shadow-2xl"
              />
            </div>
          </div>

          {/* Ambient Glow Effects */}
          <div className="absolute top-1/4 left-0 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-red-900/20 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* RIGHT PANEL: Light Cream Auth Container */}
        <div className="min-h-screen lg:col-span-5 bg-[#FDFBF7] p-8 md:p-12 lg:p-16 flex flex-col justify-center overflow-y-auto">
          <div className="max-w-md mx-auto w-full space-y-8">
            
            {/* Form Section Header */}
            <div className="text-center ">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#2B0913] tracking-tight">
                WELCOME BACK
              </h2>
            </div>

            {/* Social Auth Buttons */}
            <div className="space-y-3">
              <button
                type="button"
                className="w-full bg-[#C5A059] hover:bg-[#b08d48] text-[#2B0913] font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-3 text-xs tracking-wider transition-colors shadow-sm cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M21.35 11.1h-9.17v2.73h6.51c-.33 1.76-1.82 3.08-3.78 3.08-2.29 0-4.15-1.86-4.15-4.15s1.86-4.15 4.15-4.15c1.02 0 1.95.37 2.68 1.05l2.05-2.05C18.35 6.3 16.2 5.5 13.9 5.5 9.26 5.5 5.5 9.26 5.5 13.9s3.76 8.4 8.4 8.4c4.85 0 8.05-3.41 8.05-8.2 0-.67-.06-1.34-.2-2z"/>
                </svg>
                <span>CONTINUE WITH GOOGLE</span>
              </button>

              <button
                type="button"
                className="w-full bg-[#C5A059] hover:bg-[#b08d48] text-[#2B0913] font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-3 text-xs tracking-wider transition-colors shadow-sm cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>CONTINUE WITH EMAIL</span>
              </button>
            </div>

            {/* OR Divider */}
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-[#2B0913]/15"></div>
              <span className="flex-shrink mx-4 text-xs font-sans text-[#2B0913]/60 tracking-widest">OR</span>
              <div className="flex-grow border-t border-[#2B0913]/15"></div>
            </div>

            {/* Login Form */}
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-1">
                <label className="text-[11px] font-sans font-semibold uppercase tracking-wider text-[#2B0913]/80">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  placeholder="name@email.com"
                  className="w-full px-4 py-2.5 bg-transparent border border-[#2B0913]/40 rounded-lg text-sm text-[#2B0913] placeholder-[#2B0913]/40 focus:outline-none focus:border-[#2B0913]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-sans font-semibold uppercase tracking-wider text-[#2B0913]/80">
                  PASSWORD
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 bg-transparent border border-[#2B0913]/40 rounded-lg text-sm text-[#2B0913] placeholder-[#2B0913]/40 focus:outline-none focus:border-[#2B0913]"
                />
                <div className="text-right pt-1">
                  <a href="#forgot" className="text-xs text-[#2B0913]/70 hover:underline">
                    Forgot Password?
                  </a>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#2B0913] hover:bg-[#1a050b] text-white py-3 rounded-lg text-xs font-semibold tracking-wider uppercase transition-colors shadow-md mt-2 cursor-pointer"
              >
                LOGIN TO CHARIS
              </button>
            </form>

            {/* Sign Up Section */}
            <div className="pt-4 border-t border-[#2B0913]/10 space-y-4">
              <p className="text-center text-xs text-[#2B0913]/80">
                Need an account? 
              </p>

              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-2.5 bg-transparent border border-[#2B0913]/40 rounded-lg text-sm text-[#2B0913] placeholder-[#2B0913]/60 focus:outline-none focus:border-[#2B0913]"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-2.5 bg-transparent border border-[#2B0913]/40 rounded-lg text-sm text-[#2B0913] placeholder-[#2B0913]/60 focus:outline-none focus:border-[#2B0913]"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-2.5 bg-transparent border border-[#2B0913]/40 rounded-lg text-sm text-[#2B0913] placeholder-[#2B0913]/60 focus:outline-none focus:border-[#2B0913]"
                />
                <button
                  type="submit"
                  className="cursor-pointer w-full bg-[#C5A059] hover:bg-[#b08d48] text-[#2B0913] py-3 rounded-lg text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm"
                >
                  CREATE YOUR CHARIS ACCOUNT
                </button>
              </form>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};