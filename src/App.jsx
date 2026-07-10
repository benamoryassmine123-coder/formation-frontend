import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Formateurs from "./pages/Formateurs";
import Formations from "./pages/Formations";
import Participants from "./pages/Participants";
import Calendrier from "./pages/Calendrier";
import Rapports from "./pages/Rapports";
import Chatbot from "./pages/Chatbot";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/formateurs" element={<Formateurs />} />
          <Route path="/formations" element={<Formations />} />
          <Route path="/participants" element={<Participants />} />
          <Route path="/calendrier" element={<Calendrier />} />
          <Route path="/rapports" element={<Rapports />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

