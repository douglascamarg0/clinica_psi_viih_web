// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/authContext/AuthContext";
import { JSX } from "react/jsx-runtime";
import { GlobalStyle } from "./styles/globalStyles";
import Navbar from "./components/navBar/NavBar";

// PÁGINAS (com PageName.tsx + styles.ts)
import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import ClientDashboard from "./pages/clientPages/clientDashboard/ClientDashboard";
import ClientAppointments from "./pages/clientPages/clientAppointments/ClientAppointments";
import ClientFeedbackDetail from "./pages/clientPages/clientFeedBackDetail/ClientFeedBackDetail";
import PsychologistDashboard from "./pages/psychologistPages/psychologistDashboard/PsychologistDashboard";
import PsychologistChat from "./pages/psychologistPages/psychologistChat/PsychologistChat";
import PsychologistFeedback from "./pages/psychologistPages/psychologistFeedBack/PsychologistFeedback";
import ScheduleAppointment from "./pages/scheduleAppointment/ScheduleAppointment";
import VideoCall from "./pages/videoCall/VideoCall";
import ForumThemes from "./pages/forum/forumThemes/ForumThemes";
import ForumQuestions from "./pages/forum/forumQuestions/ForumQuestions";
import ForumAsk from "./pages/forum/forumAsk/ForumAsk";
import ClientScheduleAppointment from "./pages/clientPages/clientScheduleAppointment/ClientScheduleAppointment";
import ClientFeedbackList from "./pages/clientPages/clientFeedbackList/ClientFeedbackList";
import ClientChat from "./pages/clientPages/clientChat/ClientChat";
import ClientDiary from "./pages/clientPages/clientDiary/ClientDiary";
import ClientMaterials from "./pages/clientPages/clientMaterials/ClientMaterials";

// === ROTA PROTEGIDA ===
const ProtectedRoute = ({
  children,
  role,
}: {
  children: JSX.Element;
  role?: "client" | "psychologist";
}) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>Carregando...</div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// === APP PRINCIPAL ===
function App() {
  return (
    <AuthProvider>
      <GlobalStyle />
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* PÚBLICAS */}
          <Route path="/" element={<Home />} />
          <Route path="/forum" element={<ForumThemes />} />
          <Route path="/forum/:themeId" element={<ForumQuestions />} />
          <Route path="/forum/perguntar" element={<ForumAsk />} />
          <Route path="/login" element={<Login />} />

          {/* CLIENTE */}
          <Route
            path="/cliente"
            element={
              <ProtectedRoute role="client">
                <ClientDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cliente/consultas"
            element={
              <ProtectedRoute role="client">
                <ClientAppointments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cliente/feedback"
            element={
              <ProtectedRoute role="client">
                <ClientFeedbackList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cliente/feedback/:id"
            element={
              <ProtectedRoute role="client">
                <ClientFeedbackDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cliente/agendar"
            element={
              <ProtectedRoute role="client">
                <ClientScheduleAppointment />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cliente/chat/:id"
            element={
              <ProtectedRoute role="client">
                <ClientChat />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cliente/diario"
            element={
              <ProtectedRoute role="client">
                <ClientDiary />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cliente/materiais"
            element={
              <ProtectedRoute role="client">
                <ClientMaterials />
              </ProtectedRoute>
            }
          />

          {/* PSICÓLOGA */}
          <Route
            path="/psicologa"
            element={
              <ProtectedRoute role="psychologist">
                <PsychologistDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/psicologa/chat/:id"
            element={
              <ProtectedRoute role="psychologist">
                <PsychologistChat />
              </ProtectedRoute>
            }
          />
          <Route
            path="/psicologa/feedback/:id"
            element={
              <ProtectedRoute role="psychologist">
                <PsychologistFeedback />
              </ProtectedRoute>
            }
          />
          <Route
            path="/psicologa/agendar"
            element={
              <ProtectedRoute role="psychologist">
                <ScheduleAppointment />
              </ProtectedRoute>
            }
          />

          {/* VÍDEO (AMBOS) */}
          <Route
            path="/videochamada/:id"
            element={
              <ProtectedRoute>
                <VideoCall />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
