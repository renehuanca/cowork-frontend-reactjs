import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import { AdminLayout } from "./components/AdminLayout";
import { HomePage } from "./pages/HomePage";
import { SpacesPage } from "./pages/SpacesPage";
import { SpaceDetailPage } from "./pages/SpaceDetailPage";
import { BookingPage } from "./pages/BookingPage";
import { ConsultReservationPage } from "./pages/ConsultReservationPage";
import { AboutPage } from "./pages/AboutPage";
import { LoginPage } from "./pages/LoginPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { RequireAdmin, RequireAuth } from "./components/auth/RequireAuth";
import { CoworkDataProvider } from "./store/CoworkDataProvider";
import {
  AdminDashboardPage,
  AdminReservationsPage,
  AdminSpacesPage,
  AdminClientsPage,
  AdminReportsPage,
} from "./pages/AdminPages";
import { AdminLogsPage } from "./pages/AdminLogsPage";
import { AdminUsersPage } from "./pages/AdminUsersPage";

export default function App() {
  return (
    <CoworkDataProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/espacios" element={<SpacesPage />} />
            <Route path="/espacios/:id" element={<SpaceDetailPage />} />
            <Route path="/reservar/:id" element={<BookingPage />} />
            <Route path="/consultar-reserva" element={<ConsultReservationPage />} />
            <Route path="/nosotros" element={<AboutPage />} />
          </Route>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/olvide-contrasena" element={<ForgotPasswordPage />} />
          <Route path="/restablecer-contrasena" element={<ResetPasswordPage />} />
          <Route
            path="/admin"
            element={
              <RequireAuth>
                <AdminLayout />
              </RequireAuth>
            }
          >
            <Route index element={<AdminDashboardPage />} />
            <Route path="reservas" element={<AdminReservationsPage />} />
            <Route path="espacios" element={<AdminSpacesPage />} />
            <Route path="clientes" element={<AdminClientsPage />} />
            <Route path="reportes" element={<AdminReportsPage />} />
            <Route
              path="usuarios"
              element={
                <RequireAdmin>
                  <AdminUsersPage />
                </RequireAdmin>
              }
            />
            <Route
              path="accesos"
              element={
                <RequireAdmin>
                  <AdminLogsPage />
                </RequireAdmin>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </CoworkDataProvider>
  );
}
