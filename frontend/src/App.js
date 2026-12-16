import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { AppStoreProvider } from "@/store/AppStore";
import AppShell from "@/components/layout/AppShell";
import Start from "@/pages/Start";
import Onboarding from "@/pages/Onboarding";
import Home from "@/pages/Home";
import Budget from "@/pages/Budget";
import Tabungan from "@/pages/Tabungan";
import Checklist from "@/pages/Checklist";
import Lainnya from "@/pages/Lainnya";
import ComingSoon from "@/pages/ComingSoon";
import Vendor from "@/pages/Vendor";
import Tamu from "@/pages/Tamu";
import Kalender from "@/pages/Kalender";
import Rundown from "@/pages/Rundown";
import Seserahan from "@/pages/Seserahan";
import Konsep from "@/pages/Konsep";
import MoodBoard from "@/pages/MoodBoard";
import Berkas from "@/pages/Berkas";
import Undangan from "@/pages/Undangan";
import Invitation from "@/pages/Invitation";
import DeepTalk from "@/pages/DeepTalk";

function App() {
  return (
    <AppStoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/mulai" element={<Onboarding />} />
          <Route path="/u/:slug" element={<Invitation />} />
          <Route path="/app" element={<AppShell />}>
            <Route index element={<Home />} />
            <Route path="budget" element={<Budget />} />
            <Route path="tabungan" element={<Tabungan />} />
            <Route path="checklist" element={<Checklist />} />
            <Route path="lainnya" element={<Lainnya />} />
            <Route path="fitur/vendor" element={<Vendor />} />
            <Route path="fitur/tamu" element={<Tamu />} />
            <Route path="fitur/kalender" element={<Kalender />} />
            <Route path="fitur/rundown" element={<Rundown />} />
            <Route path="fitur/seserahan" element={<Seserahan />} />
            <Route path="fitur/konsep" element={<Konsep />} />
            <Route path="fitur/moodboard" element={<MoodBoard />} />
            <Route path="fitur/berkas" element={<Berkas />} />
            <Route path="fitur/undangan" element={<Undangan />} />
            <Route path="fitur/deeptalk" element={<DeepTalk />} />
            <Route path="fitur/:slug" element={<ComingSoon />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-center" richColors={false} toastOptions={{ className: "rounded-2xl font-sans" }} />
    </AppStoreProvider>
  );
}

export default App;
