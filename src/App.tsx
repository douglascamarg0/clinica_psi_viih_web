// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/authContext/AuthContext";
import { CustomThemeProvider } from "./context/theme/ThemeContext";
import { JSX } from "react/jsx-runtime";
import { GlobalStyle } from "./styles/globalStyles";
import Navbar from "./components/navBar/NavBar";

// PÁGINAS (com PageName.tsx + styles.ts)
import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import ClientConsultations from "./pages/clientPages/clientConsultations/ClientConsultations";
import ClientFeedbackDetail from "./pages/clientPages/clientFeedBackDetail/ClientFeedBackDetail";
import PsychologistChat from "./pages/psychologistPages/psychologistChat/PsychologistChat";
import PsychologistFeedback from "./pages/psychologistPages/psychologistFeedBack/PsychologistFeedback";
import PsychologistConsultations from "./pages/psychologistPages/psychologistConsultations/PsychologistConsultations";
import PsychologistClientList from "./pages/psychologistPages/psychologistClientList/PsychologistClientList";
import PsychologistPatientDiary from "./pages/psychologistPages/psychologistPatientDiary/PsychologistPatientDiary";
import PsychologistScheduleAppointment from "./pages/psychologistPages/psychologistScheduleAppointment/PsychologistScheduleAppointment";
import PsychologistSettings from "./pages/psychologistPages/psychologistSettings/PsychologistSettings";
import VideoCall from "./pages/videoCall/VideoCall";
import ForumThemes from "./pages/forum/forumThemes/ForumThemes";
import ForumQuestions from "./pages/forum/forumQuestions/ForumQuestions";
import ForumAsk from "./pages/forum/forumAsk/ForumAsk";
import PsychologistForumList from "./pages/psychologistPages/psychologistForum/PsychologistForumList";
import ClientScheduleAppointment from "./pages/clientPages/clientScheduleAppointment/ClientScheduleAppointment";
import ClientFeedbackList from "./pages/clientPages/clientFeedbackList/ClientFeedbackList";
import ClientChat from "./pages/clientPages/clientChat/ClientChat";
import ClientDiary from "./pages/clientPages/clientDiary/ClientDiary";
import ClientMaterials from "./pages/clientPages/clientMaterials/ClientMaterials";
import { LoadingSpinner } from "./components/loading/LoadingSpinner";
import { AccessStepGuard } from "./components/accessStepGuard/AccessStepGuard";
import Profile from "./pages/profile/Profile";
import EditProfile from "./pages/profile/EditProfile";
import PatientSettings from "./pages/clientPages/clientSettings/PatientSettings";
import AdminUserRegistration from "./pages/adminPages/adminUserRegistration/AdminUserRegistration";
import AdminPatientLink from "./pages/adminPages/adminPatientLink/AdminPatientLink";
import AdminConsultations from "./pages/adminPages/adminConsultations/AdminConsultations";
import AdminUsers from "./pages/adminPages/adminUsers/AdminUsers";
import AdminScheduleAppointment from "./pages/adminPages/adminScheduleAppointment/AdminScheduleAppointment";
import ClientUnreadMessages from "./pages/clientPages/unreadMessages/ClientUnreadMessages";
import PsychologistUnreadMessages from "./pages/psychologistPages/unreadMessages/PsychologistUnreadMessages";
import AdminForumThemes from "./pages/adminPages/adminForum/adminForumThemes";
import AdminForumQuestions from "./pages/adminPages/adminForum/adminForumQuestions";
import PsychologistPatientDetails from "./pages/psychologistPages/psychologistPatientDetails/PsychologistPatientDetails";
import ClientPrivacy from "./pages/clientPages/clientPrivacy/ClientPrivacy";
import ClientAssessments from "./pages/clientPages/clientAssessments/ClientAssessments";
import ClientAssessmentForm from "./pages/clientPages/clientAssessmentForm/ClientAssessmentForm";
import AdminFinancial from "./pages/adminPages/adminFinancial/AdminFinancial";
import AdminBackup from "./pages/adminPages/adminBackup/AdminBackup";
import AssessmentManagement from "./pages/assessments/AssessmentManagement";
import NewAssessment from "./pages/psychologistPages/psychologistAssessmentHistory/NewAssessment";

// === ROTA PROTEGIDA ===
const mapRoleToFrontend = (role: string): "client" | "psychologist" | "admin" => {
  if (role === "pacient" || role === "client") return "client";
  if (role === "psicologa" || role === "psychologist") return "psychologist";
  if (role === "admin") return "admin";
  return "client";
};

const ProtectedRoute = ({
  children,
  roles,
}: {
  children: JSX.Element;
  roles?: ("pacient" | "client" | "psychologist" | "admin")[];
}) => {
  const { user, isLoading, hasRole } = useAuth();

  if (isLoading) {
    return <LoadingSpinner fullPage />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && roles.length > 0) {
    const frontendRoles = roles.map(r => mapRoleToFrontend(r));
    const hasAccess = frontendRoles.some(role => hasRole(role));
    if (!hasAccess) {
      return <Navigate to="/" replace />;
    }
  }

  return children;
};

// === APP PRINCIPAL ===
function App() {
  return (
    <AuthProvider>
      <CustomThemeProvider>
        <BrowserRouter>
          <GlobalStyle />
          <Navbar />
          <Routes>
            {/* PÚBLICAS */}
            <Route path="/" element={<Home />} />
            <Route path="/forum" element={<ForumThemes />} />
            <Route path="/forum/:themeId" element={<ForumQuestions />} />
            <Route path="/forum/perguntar" element={<ForumAsk />} />
            <Route path="/login" element={<Login />} />

            {/* DASHBOARD - UNIFICADO PARA TODOS OS ROLES */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <AccessStepGuard>
                    <Dashboard />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />

            {/* CLIENTE */}
            <Route
              path="/cliente/privacidade"
              element={
                <ProtectedRoute roles={["client"]}>
                  <ClientPrivacy />
                </ProtectedRoute>
              }
            />
            <Route
              path="/cliente/consultas"
              element={
                <ProtectedRoute roles={["client"]}>
                  <AccessStepGuard>
                    <ClientConsultations />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/cliente/feedback"
              element={
                <ProtectedRoute roles={["client"]}>
                  <AccessStepGuard>
                    <ClientFeedbackList />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/cliente/feedback-detalhe"
              element={
                <ProtectedRoute roles={["client"]}>
                  <AccessStepGuard>
                    <ClientFeedbackDetail />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/cliente/agendar"
              element={
                <ProtectedRoute roles={["client"]}>
                  <AccessStepGuard>
                    <ClientScheduleAppointment />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/cliente/avaliacoes"
              element={
                <ProtectedRoute roles={["client"]}>
                  <ClientAssessments />
                </ProtectedRoute>
              }
            />
            <Route
              path="/cliente/avaliacoes/:id"
              element={
                <ProtectedRoute roles={["client"]}>
                  <ClientAssessmentForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/cliente/chat"
              element={
                <ProtectedRoute roles={["client"]}>
                  <AccessStepGuard>
                    <ClientChat />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/cliente/chat/:id"
              element={
                <ProtectedRoute roles={["client"]}>
                  <AccessStepGuard>
                    <ClientChat />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/cliente/mensagens"
              element={
                <ProtectedRoute roles={["client"]}>
                  <AccessStepGuard>
                    <ClientUnreadMessages />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/cliente/diario"
              element={
                <ProtectedRoute roles={["client"]}>
                  <AccessStepGuard>
                    <ClientDiary />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/paciente/configuracoes"
              element={
                <ProtectedRoute roles={["client"]}>
                  <AccessStepGuard>
                    <PatientSettings />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/cliente/materiais"
              element={
                <ProtectedRoute roles={["client"]}>
                  <AccessStepGuard>
                    <ClientMaterials />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />

            {/* PSICÓLOGA - Todas as rotas com AccessStepGuard */}
            <Route
              path="/psicologa"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <Dashboard />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/chat"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <PsychologistChat />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/chat/:id"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <PsychologistChat />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/mensagens"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <PsychologistUnreadMessages />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/feedback"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <PsychologistFeedback />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/agendar"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <PsychologistScheduleAppointment />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/consultas"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <PsychologistConsultations />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/configuracoes"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <PsychologistSettings />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />

            {/* VÍDEO (AMBOS) */}
            <Route
              path="/videochamada/:id"
              element={
                <ProtectedRoute>
                  <AccessStepGuard>
                    <VideoCall />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />

            <Route
              path="/psicologa/pacientes"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <PsychologistClientList />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/diario-paciente"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <PsychologistPatientDiary />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/pacientes/cadastrar"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <AdminUserRegistration />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/pacientes/detalhes"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <PsychologistPatientDetails />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            {/* Mantendo rota antiga por compatibilidade se necessário, mas idealmente redirecionar ou remover */}
            <Route
              path="/psicologa/diario-paciente"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <Navigate to="/psicologa/pacientes/detalhes" replace />
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/forum"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <PsychologistForumList />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/avaliacoes"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <AssessmentManagement />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/psicologa/avaliacoes/nova"
              element={
                <ProtectedRoute roles={["psychologist"]}>
                  <AccessStepGuard>
                    <NewAssessment />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />

            {/* PERFIL */}
            <Route
              path="/perfil"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            {/* ADMIN - Todas as rotas com AccessStepGuard */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AccessStepGuard>
                    <Dashboard />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/usuarios"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AccessStepGuard>
                    <AdminUsers />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/vincular-pacientes"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AccessStepGuard>
                    <AdminPatientLink />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/usuarios/cadastrar"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AccessStepGuard>
                    <AdminUserRegistration />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/consultas"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AccessStepGuard>
                    <AdminConsultations />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/agendar"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AccessStepGuard>
                    <AdminScheduleAppointment />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/forum/temas"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AccessStepGuard>
                    <AdminForumThemes />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/forum/perguntas"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AccessStepGuard>
                    <AdminForumQuestions />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/financeiro"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AccessStepGuard>
                    <AdminFinancial />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/sistema"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AccessStepGuard>
                    <AdminBackup />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/avaliacoes"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AccessStepGuard>
                    <AssessmentManagement />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/avaliacoes/nova"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AccessStepGuard>
                    <NewAssessment />
                  </AccessStepGuard>
                </ProtectedRoute>
              }
            />

            <Route
              path="/perfil/editar"
              element={
                <ProtectedRoute>
                  <EditProfile />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CustomThemeProvider>
    </AuthProvider>
  );
}

export default App;
