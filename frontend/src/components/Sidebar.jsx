import React from 'react';
import { LayoutDashboard, Users, Briefcase, LogOut, Shield } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar({ user, onLogout, isMobileOpen }) {
    const location = useLocation();
    return (
        <aside className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-navy-card/90 backdrop-blur-xl border-r border-border-glass flex flex-col transition-transform duration-300 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
            <div className="h-20 px-6 flex items-center gap-3 border-b border-border-glass">
                <div className="bg-neon-blue/10 p-2 rounded-lg border border-neon-blue/20">
                    <Shield className="text-neon-blue w-6 h-6 stroke-[1.5]" />
                </div>
                <h1 className="font-semibold tracking-tight text-white text-lg">Campus <span className="text-neon-blue font-bold">ZTA</span></h1>
            </div>
            
            <nav className="flex-1 px-4 py-8 space-y-2">
                <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Navigation</p>
                <Link to="/dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${location.pathname === '/dashboard' ? 'bg-neon-blue/10 text-neon-blue border border-neon-blue/20 shadow-[0_0_15px_rgba(56,189,248,0.1)]' : 'text-slate-400 hover:text-white hover:bg-navy-card-hover'}`}>
                    <LayoutDashboard size={18} /> Dashboard
                </Link>
                {user.role !== 'student' && (
                    <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-navy-card-hover rounded-xl font-medium transition-colors">
                        <Users size={18} /> Faculty Roster
                    </a>
                )}
                <Link to="/storage" className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${location.pathname === '/storage' ? 'bg-neon-blue/10 text-neon-blue border border-neon-blue/20 shadow-[0_0_15px_rgba(56,189,248,0.1)]' : 'text-slate-400 hover:text-white hover:bg-navy-card-hover'}`}>
                    <Briefcase size={18} /> Secure Storage
                </Link>
            </nav>
            
            <div className="p-4 border-t border-border-glass">
                <div className="flex items-center gap-3 px-4 py-3 mb-2 rounded-xl bg-navy-deep border border-border-glass shadow-inner">
                    <div className="w-9 h-9 rounded-full bg-navy-card-hover border border-border-glass flex items-center justify-center text-neon-blue font-semibold text-sm">
                        {user.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                        <p className="text-xs text-emerald-verified capitalize leading-none pt-1 font-mono tracking-wide">{user.role}</p>
                    </div>
                </div>
                <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-400 hover:text-red-alert hover:bg-red-alert/10 rounded-lg transition-colors border border-transparent hover:border-red-alert/20">
                    <LogOut size={16} /> Disconnect Session
                </button>
            </div>
        </aside>
    );
}
