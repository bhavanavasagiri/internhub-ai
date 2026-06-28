import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import ResumeBuilder from "./pages/ResumeBuilder";
import CoverLetter from "./pages/CoverLetter";
import Interview from "./pages/Interview";
import Analytics from "./pages/Analytics";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/resume" element={<ResumeBuilder />} />
      <Route path="/cover-letter" element={<CoverLetter />} />
      <Route path="/interview" element={<Interview />} />
      <Route path="/analytics" element={<Analytics />} />
    </Routes>
  );
}

export default App;