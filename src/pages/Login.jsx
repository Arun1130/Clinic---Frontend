import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useLoginPatientMutation } from '../features/auth/authApi';
import { setCredentials } from '../features/auth/authSlice';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const [loginPatient, { isLoading }] = useLoginPatientMutation();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        try {
            const response = await loginPatient({ email, password }).unwrap();
            dispatch(setCredentials({ patient: response.patient, token: response.token }));
            navigate('/available-slots');
        } catch (err) {
            setErrorMsg(err?.data?.message || 'Invalid email or password.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">
                <h2 className="text-2xl font-bold text-slate-800 text-center mb-2">
                    Clinic Patient Login
                </h2>
                <p className="text-sm text-slate-500 text-center mb-6">
                    Sign in to manage your appointments
                </p>

                {errorMsg && (
                    <div className="mb-4 p-3 rounded bg-red-50 text-red-600 text-sm border border-red-200">
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <input
                            type="email"
                            required
                            placeholder="karthik@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                        <input
                            type="password"
                            required
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-50 cursor-pointer"
                    >
                        {isLoading ? 'Signing in...' : 'Login'}
                    </button>
                </form>

                <p className="text-sm text-center text-slate-600 mt-6">
                    Don&apos;t have an account?{' '}
                    <Link to="/signup" className="text-teal-600 font-medium hover:underline">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
}