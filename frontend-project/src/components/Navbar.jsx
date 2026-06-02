import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">EPMS</h1>
        <div className="flex space-x-6 items-center">
          <a
            href="/dashboard"
            className="text-gray-700 hover:text-blue-600 font-semibold transition"
          >
            Dashboard
          </a>
          <a
            href="/employees"
            className="text-gray-700 hover:text-blue-600 font-semibold transition"
          >
            Employees
          </a>
          <a
            href="/departments"
            className="text-gray-700 hover:text-blue-600 font-semibold transition"
          >
            Departments
          </a>
          <a
            href="/salaries"
            className="text-gray-700 hover:text-blue-600 font-semibold transition"
          >
            Salaries
          </a>
          <a
            href="/reports"
            className="text-gray-700 hover:text-blue-600 font-semibold transition"
          >
            Reports
          </a>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
