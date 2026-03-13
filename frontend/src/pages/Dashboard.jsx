import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, Users, Briefcase, ShieldCheck, ShieldAlert, ChevronRight, Activity } from 'lucide-react';
import { api } from '../api';
import Sidebar from '../components/Sidebar';
import DashboardHeader from '../components/DashboardHeader';
import AdminThreatMonitor from '../components/AdminThreatMonitor';

const fadeUp = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const SkeletonLoader = () => (
    <div className="animate-pulse space-y-6">
        <div className="h-10 bg-border-glass rounded w-1/3"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-64 bg-border-glass rounded-2xl"></div>
            <div className="h-64 bg-border-glass rounded-2xl"></div>
            <div className="h-48 bg-border-glass rounded-2xl md:col-span-2"></div>
        </div>
    </div>
);

export default function Dashboard({ user, setAuth }) {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (user.role !== 'student') {
            api.get('/dashboard')
                .then(res => {
                    setStudents(res.data.data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
        } else {
            setLoading(false);
        }
    }, [user.role]);

    return (
        <div className="flex h-screen bg-navy-deep bg-grid-pattern overflow-hidden">
            
            <Sidebar user={user} onLogout={() => setAuth(null)} isMobileOpen={isMobileOpen} />
            
            {/* Mobile backdrop */}
            {isMobileOpen && (
                <div className="fixed inset-0 bg-navy-deep/80 z-30 md:hidden backdrop-blur-sm" onClick={() => setIsMobileOpen(false)}></div>
            )}

            <div className="flex-1 flex flex-col relative z-20 w-full overflow-hidden">
                <DashboardHeader user={user} onMenuClick={() => setIsMobileOpen(true)} />
                
                <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-10 terminal-scroll relative z-10">

                    <div className="max-w-7xl mx-auto space-y-8 relative">
                        
                        <div className="py-2">
                            <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Welcome, {user.name}</h2>
                            <p className="text-slate-400">Manage your connected ZTA session and academic resources.</p>
                        </div>

                        {loading ? (
                            <SkeletonLoader />
                        ) : (
                            <motion.div 
                                variants={staggerContainer}
                                initial="hidden"
                                animate="visible"
                                className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8"
                            >
                                {user.role === 'student' && (
                                    <>
                                        <motion.div variants={fadeUp} className="glass-card p-6 md:p-8 rounded-2xl flex flex-col justify-between group hover:border-neon-blue/40 transition-colors lg:col-span-1">
                                            <div>
                                                <div className="bg-navy-deep w-12 h-12 rounded-xl border border-border-glass flex items-center justify-center mb-6 text-neon-blue">
                                                    <Briefcase size={22} />
                                                </div>
                                                <h3 className="text-xl font-semibold mb-1 text-white tracking-tight">Today's Academic Schedule</h3>
                                                <p className="text-sm text-slate-400 mb-8">End-to-end encrypted timetable sync.</p>
                                            </div>

                                            <ul className="space-y-3">
                                                <li className="flex justify-between items-center p-4 bg-navy-deep/50 rounded-xl border border-border-glass hover:border-neon-blue/30 transition-colors group/item">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-1.5 h-8 bg-neon-blue shadow-[0_0_8px_rgba(56,189,248,0.5)] rounded-full"></div>
                                                        <span className="font-medium text-white">Advanced Cryptography</span>
                                                    </div>
                                                    <span className="text-neon-blue text-xs font-mono bg-neon-blue/10 px-2.5 py-1.5 rounded-md border border-neon-blue/20">10:00 AM</span>
                                                </li>
                                                <li className="flex justify-between items-center p-4 bg-navy-deep/50 rounded-xl border border-border-glass hover:border-emerald-verified/30 transition-colors group/item">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-1.5 h-8 bg-emerald-verified shadow-[0_0_8px_rgba(16,185,129,0.5)] rounded-full"></div>
                                                        <span className="font-medium text-white">Network Security</span>
                                                    </div>
                                                    <span className="text-emerald-verified text-xs font-mono bg-emerald-verified/10 px-2.5 py-1.5 rounded-md border border-emerald-verified/20">01:00 PM</span>
                                                </li>
                                            </ul>
                                        </motion.div>

                                        <motion.div variants={fadeUp} onClick={() => navigate('/storage')} className="glass-card bg-navy-card/30 p-6 md:p-8 rounded-2xl border-dashed border border-border-glass hover:border-emerald-verified/50 group flex flex-col items-center justify-center cursor-pointer min-h-[320px] transition-all hover:bg-emerald-verified/5 lg:col-span-2">
                                            <div className="p-6 rounded-3xl bg-navy-deep/50 border border-border-glass shadow-lg mb-6 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] transition-all duration-500 group-hover:border-emerald-verified/40 text-slate-400 group-hover:text-emerald-verified">
                                                <UploadCloud size={44} />
                                            </div>
                                            <p className="font-semibold text-white text-xl tracking-tight mb-2">Secure File Dropzone</p>
                                            <p className="text-sm text-slate-400 text-center max-w-sm">Drag and drop academic assignments. Data is transmitted securely over the authenticated ZTA Tunnel.</p>
                                        </motion.div>
                                    </>
                                )}

                                {(user.role === 'faculty' || user.role === 'admin') && (
                                    <>
                                        {/* Action Cards Grid */}
                                        <motion.div variants={fadeUp} className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-transform border-t border-t-neon-blue/50 flex flex-col justify-between h-40 group cursor-pointer lg:col-span-1">
                                            <div className="flex justify-between items-start">
                                                <div className="p-3 rounded-lg bg-navy-deep border border-border-glass text-neon-blue">
                                                    <Users size={20} />
                                                </div>
                                                <ChevronRight size={20} className="text-slate-500 group-hover:text-white transition-colors" />
                                            </div>
                                            <div>
                                                <h4 className="text-white font-medium text-lg">Student Roster</h4>
                                                <p className="text-xs text-slate-400">View identities</p>
                                            </div>
                                        </motion.div>

                                        <motion.div variants={fadeUp} onClick={() => navigate('/storage')} className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-transform border-t border-t-emerald-verified/50 flex flex-col justify-between h-40 group cursor-pointer lg:col-span-1">
                                            <div className="flex justify-between items-start">
                                                <div className="p-3 rounded-lg bg-navy-deep border border-border-glass text-emerald-verified">
                                                    <UploadCloud size={20} />
                                                </div>
                                                <ChevronRight size={20} className="text-slate-500 group-hover:text-white transition-colors" />
                                            </div>
                                            <div>
                                                <h4 className="text-white font-medium text-lg">Secure Drop</h4>
                                                <p className="text-xs text-slate-400">Receive assignments</p>
                                            </div>
                                        </motion.div>

                                        <motion.div variants={fadeUp} className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-transform border-t border-t-amber-unverified/50 flex flex-col justify-between h-40 group cursor-pointer lg:col-span-1">
                                            <div className="flex justify-between items-start">
                                                <div className="p-3 rounded-lg bg-navy-deep border border-border-glass text-amber-unverified">
                                                    <Activity size={20} />
                                                </div>
                                                <ChevronRight size={20} className="text-slate-500 group-hover:text-white transition-colors" />
                                            </div>
                                            <div>
                                                <h4 className="text-white font-medium text-lg">Security Alerts</h4>
                                                <p className="text-xs text-slate-400">System anomalies</p>
                                            </div>
                                        </motion.div>

                                        {user.role === 'admin' && <AdminThreatMonitor />}
                                        
                                        <motion.div variants={fadeUp} className="glass-card p-0 rounded-2xl col-span-full overflow-hidden">
                                            <div className="p-6 md:p-8 border-b border-border-glass flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-navy-card/40">
                                                <div>
                                                    <h3 className="text-xl font-semibold text-white tracking-tight">Student Integrity Roster</h3>
                                                    <p className="text-sm text-slate-400 mt-1">Faculty Administrative Controls over connected devices</p>
                                                </div>
                                            </div>
                                            
                                            <div className="overflow-x-auto bg-navy-deep/30">
                                                <table className="w-full text-left border-collapse">
                                                    <thead>
                                                        <tr className="border-b border-border-glass bg-navy-card/80 text-xs font-semibold text-slate-400 uppercase tracking-widest">
                                                            <th className="p-4 md:px-8">Identity</th>
                                                            <th className="p-4 md:px-8 hidden sm:table-cell">Contact</th>
                                                            <th className="p-4 md:px-8">Status Link</th>
                                                            <th className="p-4 md:px-8 text-right">Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-border-glass">
                                                        {students.map(s => (
                                                            <tr key={s._id} className="hover:bg-navy-card/50 transition-colors group">
                                                                <td className="p-4 md:px-8">
                                                                    <p className="text-sm font-semibold text-white">{s.name}</p>
                                                                </td>
                                                                <td className="p-4 md:px-8 text-sm text-slate-400 hidden sm:table-cell">{s.email}</td>
                                                                <td className="p-4 md:px-8">
                                                                    {s.isVerifiedByZTA ? 
                                                                        <span className="inline-flex items-center gap-1.5 text-[#00B37E] text-xs font-mono font-bold bg-[#00B37E]/15 border border-[#00B37E]/30 px-3 py-1.5 rounded-full shadow-[0_0_10px_rgba(0,179,126,0.2)]">
                                                                            <ShieldCheck size={14}/> Verified
                                                                        </span> : 
                                                                        <span className="inline-flex items-center gap-1.5 text-amber-unverified text-xs font-mono font-bold bg-amber-unverified/15 border border-amber-unverified/30 px-3 py-1.5 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                                                                            <ShieldAlert size={14}/> Untrusted
                                                                        </span>
                                                                    }
                                                                </td>
                                                                <td className="p-4 md:px-8 text-right">
                                                                    <button className="inline-flex items-center justify-center gap-1 bg-navy-card hover:bg-neon-blue text-slate-300 hover:text-navy-deep border border-border-glass hover:border-neon-blue font-semibold px-4 py-2 rounded-xl text-xs transition-all shadow-sm active:scale-95">
                                                                        Mark Present
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                        {students.length === 0 && (
                                                            <tr>
                                                                <td colSpan="4" className="p-16 text-center text-sm text-slate-500">
                                                                    <Users size={32} className="mx-auto mb-4 opacity-30 text-neon-blue" />
                                                                    <p className="text-lg text-white font-medium mb-1">No students verified</p>
                                                                    <p>Run the MongoDB Database Seeding script on the login portal.</p>
                                                                </td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </motion.div>
                                    </>
                                )}
                            </motion.div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
