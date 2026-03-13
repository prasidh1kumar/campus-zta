import React from 'react';
import { Menu, ShieldCheck, ShieldAlert } from 'lucide-react';

export default function DashboardHeader({ user, onMenuClick }) {
    const isSecure = user.isVerifiedByZTA;

    return (
        <header className="h-20 bg-navy-card/80 backdrop-blur-md border-b border-border-glass px-6 md:px-10 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-4">
                <button onClick={onMenuClick} className="md:hidden text-slate-400 hover:text-white transition-colors p-2 -ml-2">
                    <Menu size={20} />
                </button>
                <div className="hidden sm:block">
                    <h2 className="text-lg font-semibold text-white tracking-tight">Campus ZTA Gateway</h2>
                </div>
            </div>
            
            <div className="flex items-center gap-3 bg-navy-card border border-border-glass px-4 py-2 rounded-full shadow-sm">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest hidden sm:inline-block pr-3 border-r border-border-glass">Tunnel Status</span>
                {isSecure ? (
                    <div className="flex items-center gap-2 text-emerald-verified text-sm font-semibold tracking-wide">
                        <ShieldCheck size={16} /> Secured
                        <div className="w-2 h-2 rounded-full bg-emerald-verified shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse-fast ml-1"></div>
                    </div>
                ) : (
                    <div className="flex items-center gap-2 text-amber-unverified text-sm font-semibold tracking-wide">
                        <ShieldAlert size={16} /> Unverified
                        <div className="w-2 h-2 rounded-full bg-amber-unverified shadow-[0_0_8px_rgba(245,158,11,0.8)] animate-pulse-slow ml-1"></div>
                    </div>
                )}
            </div>
        </header>
    );
}
