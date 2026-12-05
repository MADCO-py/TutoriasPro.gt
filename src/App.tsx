import { Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Assistant } from "@/components/Assistant";
import { Home } from "@/pages/Home";
import { TutorProfile } from "@/pages/TutorProfile";
import { BecomeMentor } from "@/pages/BecomeMentor";
import { Exam } from "@/pages/Exam";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tutor/:slug" element={<TutorProfile />} />
          <Route path="/prueba" element={<Exam />} />
          <Route path="/quiero-ser-tutor" element={<BecomeMentor />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
      <Assistant />
    </div>
  );
}
