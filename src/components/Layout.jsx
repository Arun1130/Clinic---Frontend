import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Calendar, CheckSquare, LogOut, Stethoscope } from 'lucide-react';
import { logout } from '../features/auth/authSlice';

export default function Layout() {
    const { patient } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const navLinkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${isActive
            ? 'bg-teal-600 text-white shadow-sm'
            : 'text-slate-600 hover:bg-slate-100'
        }`;

    return (
        <div className="min-h-screen flex bg-slate-50">
            {/* Left Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between">
                <div>
                    <div className="h-16 flex items-center gap-2.5 px-6 border-b border-slate-200">
                        <Stethoscope className="w-6 h-6 text-teal-600" />
                        <span className="text-xl font-bold text-slate-800">Clinic</span>
                    </div>

                    <nav className="p-4 space-y-2">
                        <NavLink to="/available-slots" className={navLinkClass}>
                            <Calendar className="w-5 h-5" />
                            Available Slots
                        </NavLink>
                        <NavLink to="/booked-slots" className={navLinkClass}>
                            <CheckSquare className="w-5 h-5" />
                            Booked Slots
                        </NavLink>
                    </nav>
                </div>

                {/* Patient Footer & Logout */}
                <div className="p-4 border-t border-slate-200">
                    {patient && (
                        <div className="mb-3 px-2">
                            <p className="text-sm font-semibold text-slate-800 truncate">
                                {patient.fullName}
                            </p>
                            <p className="text-xs text-slate-500 truncate">{patient.email}</p>
                        </div>
                    )}
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition cursor-pointer"
                    >
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-8">
                <Outlet />
            </main>
        </div>
    );
}