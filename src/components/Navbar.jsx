export default function Navbar({ onLogout }) {
  return (
    <nav className="bg-blue-600 text-white flex justify-between px-6 py-3">
      <h1 className="text-xl font-bold">My Dashboard</h1>
      <ul className="flex gap-6">
        <li><a href="/dashboard" className="hover:underline">Home</a></li>
        <li><a href="#" className="hover:underline">Profile</a></li>
        <li><a href="#" className="hover:underline">Settings</a></li>
      </ul>
      <button
        onClick={onLogout}
        className="bg-red-500 px-3 py-1 rounded hover:bg-red-700"
      >
        Logout
      </button>
    </nav>
  );
}
