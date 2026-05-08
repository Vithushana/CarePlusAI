import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Residents from "./pages/Residents.jsx";
import AddResident from "./pages/AddResident.jsx";
import ResidentDetails from "./pages/ResidentDetails.jsx";
import Alerts from "./pages/Alerts.jsx";
import Layout from "./components/Layout.jsx";

const isLoggedIn = () => {
  return Boolean(localStorage.getItem("carepulse_user"));
};

const ProtectedRoute = ({ children }) => {
  return isLoggedIn() ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="residents" element={<Residents />} />
        <Route path="residents/add" element={<AddResident />} />
        <Route path="residents/:id" element={<ResidentDetails />} />
        <Route path="alerts" element={<Alerts />} />
      </Route>
    </Routes>
  );
}

export default App;
