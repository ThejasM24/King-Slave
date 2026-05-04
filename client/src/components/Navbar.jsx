import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800">Notes Maker</h1>
        {user && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">Hi, {user.name}</span>
            <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded-md">Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
