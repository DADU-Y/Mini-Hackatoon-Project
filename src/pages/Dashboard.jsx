import { useDispatch } from "react-redux";
import { clearUser } from "../features/userSlice.jsx";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = () => {
    dispatch(clearUser());
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onLogout={logout} />
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Welcome to Dashboard</h2>
        <p className="text-gray-700">This is your main area. Add features here.</p>
      </div>
    </div>
  );
}
