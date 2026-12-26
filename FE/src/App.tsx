
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import ProtectedRoute from "./components/protected-route";
import LoginPage from "./features/auth/pages/login-page";
import DashboardPage from "./features/dashboard/pages/dashboard-page";
import UsersPage from "./features/user/pages/user-page";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Trang mặc định */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Trang không cần đăng nhập */}
        <Route path="/login" element={<LoginPage />} />

        {/* Trang yêu cầu đăng nhập */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/users" element={<UsersPage />} />
        </Route>

        {/* Trang không tồn tại */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;