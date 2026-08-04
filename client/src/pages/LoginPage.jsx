import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return <AuthForm title="Login" form={form} setForm={setForm} handleSubmit={handleSubmit} loading={loading} error={error} linkText="No account? Register" linkTo="/register" />;
};

const AuthForm = ({ title, form, setForm, handleSubmit, loading, error, linkText, linkTo }) => (
  <div className="min-h-screen flex items-center justify-center px-4">
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md w-full max-w-md space-y-4">
      <h2 className="text-2xl font-bold text-center">{title}</h2>
      {title === 'Register' && <input className="w-full border px-3 py-2 rounded-lg" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />}
      <input type="email" className="w-full border px-3 py-2 rounded-lg" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      <input type="password" className="w-full border px-3 py-2 rounded-lg" placeholder="Password" minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button disabled={loading} className="w-full bg-indigo-600 text-white py-2 rounded-lg disabled:opacity-60">{loading ? 'Please wait...' : title}</button>
      <Link className="text-indigo-600 text-sm block text-center" to={linkTo}>{linkText}</Link>
    </form>
  </div>
);

export default LoginPage;
export { AuthForm };
