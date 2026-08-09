import { Layout } from './components/Layout';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LandingPage } from './LandingPage';
import { SignUp } from './pages/SignUp';
import { AIConceirge } from './pages/AIConceirge';
export default function App() {
  return (
    <BrowserRouter>
      <Layout onSignInClick={() => console.log('Navigate to Auth Page')}>

        {/* Hero Section / Landing View */}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/ai-conceirge" element={<AIConceirge />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
    