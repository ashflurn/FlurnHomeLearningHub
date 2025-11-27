import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, CreditCard, LogOut, Building } from 'lucide-react';
import { cn } from '../lib/utils';

export default function DashboardLayout() {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/');
    };

    return (
        <div className="flex h-screen bg-slate-950 font-sans text-slate-100">
            {/* Sidebar */}
            <aside className="w-64 glass-panel border-r border-slate-700/50 flex flex-col fixed h-full z-10">
                <div className="p-6 border-b border-slate-700/50 flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-brand-500/50">
                        C
                    </div>
                    <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-brand-500">CommunityConnect</span>
                </div>

                <div className="p-4 flex-1 overflow-y-auto">
                    <div className="mb-6 px-4">
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Community</p>
                        <div className="flex items-center gap-2 text-slate-200 font-medium">
                            <Building className="w-4 h-4 text-brand-400" />
                            <span>Sunshine Apts</span>
                        </div>
                    </div>

                    <nav className="space-y-1">
                        <NavItem to="/dashboard" end icon={<LayoutDashboard className="w-5 h-5" />} label="Overview" />
                        <NavItem to="/dashboard/vendors" icon={<Users className="w-5 h-5" />} label="Vendors" />
                        <NavItem to="/dashboard/classes" icon={<Calendar className="w-5 h-5" />} label="Classes" />
                        <NavItem to="/dashboard/payments" icon={<CreditCard className="w-5 h-5" />} label="Payments" />
                    </nav>
                </div>

                <div className="p-4 border-t border-slate-700/50">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-colors font-medium"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8 overflow-y-auto bg-slate-900">
                <div className="max-w-6xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

function NavItem({ to, icon, label, end = false }: { to: string, icon: React.ReactNode, label: string, end?: boolean }) {
    return (
        <NavLink
            to={to}
            end={end}
            className={({ isActive }) =>
                cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium",
                    isActive
                        ? "bg-gradient-to-r from-brand-500/20 to-amber-500/20 text-brand-400 border border-brand-500/30 shadow-lg shadow-brand-500/20"
                        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                )
            }
        >
            {icon}
            <span>{label}</span>
        </NavLink>
    );
}
