import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Fingerprint, Activity, ArrowRight } from 'lucide-react';
import { api } from '../api';

const pulseGlow = {
    animate: {
        boxShadow: ["0 0 0px rgba(56, 189, 248, 0)", "0 0 20px rgba(56, 189, 248, 0.4)", "0 0 0px rgba(56, 189, 248, 0)"],
        transition: { duration: 2, repeat: Infinity }
    }
};

export default function Login({ setAuth }) {
    const [step, setStep] = useState(0);
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const steps = [
        { text: "Initiating Connection", icon: <Activity className="text-neon-blue w-6 h-6" /> },
        { text: "Verifying Identity", icon: <Fingerprint className="text-neon-blue w-6 h-6" /> },
        { text: "Checking Device Integrity", icon: <Lock className="text-neon-blue w-6 h-6" /> },
        { text: "Establishing Encrypted Tunnel", icon: <Shield className="text-emerald-verified w-6 h-6" /> },
    ];

    const handleLogin = async (e) => {
        e?.preventDefault();
        if(!email) return;
        setLoading(true);
        
        for(let i=1; i<=steps.length; i++) {
            setStep(i);
            await new Promise(r => setTimeout(r, 600));
        }

        try {
            const res = await api.post('/handshake', { email });
            setAuth(res.data.user);
            navigate('/dashboard');
        } catch(err) {
            alert("Handshake Failed: " + (err.response?.data?.error || err.message));
            setStep(0);
        } finally {
            setLoading(false);
        }
    };

    const handleSeedDB = async () => {
        try {
            const res = await api.post('/seed');
            alert(res.data.message + ". You can now login!");
        } catch(err) {
            alert("Failed to seed database: " + err.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-navy-deep bg-grid-pattern">
            
            {/* Background glowing gradients */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[120px] pointer-events-none opacity-60 mix-blend-screen"></div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="glass-card p-8 sm:p-10 rounded-2xl w-full max-w-[420px] z-10"
            >
                <div className="flex flex-col items-center mb-8">
                    <motion.div variants={pulseGlow} animate="animate" className="bg-navy-card-hover p-4 rounded-2xl border border-neon-blue/30 mb-5 relative top-0 group hover:-translate-y-1 transition-transform">
                        <Shield className="text-neon-blue w-9 h-9 stroke-[1.5]" />
                    </motion.div>
                    <h2 className="text-2xl font-semibold text-white tracking-tight mb-2">Zero Trust Authorization</h2>
                    <p className="text-slate-400 text-sm text-center">Enter your email to authenticate via ZTA.</p>
                </div>
                
                {step === 0 ? (
                    <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                        <form onSubmit={handleLogin} className="space-y-5">
                            <div>
                                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Campus Email</label>
                                <input 
                                    type="email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input-neon"
                                    placeholder="alice@campus.edu"
                                />
                            </div>
                            <button 
                                type="submit" 
                                disabled={loading || !email}
                                className="btn-neon flex items-center justify-center gap-2 group"
                            >
                                Initiate Handshake
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                        
                        <div className="pt-6 border-t border-border-glass">
                            <p className="text-xs text-slate-500 mb-3 font-semibold uppercase tracking-wider text-center">Quick Login Profiles</p>
                            <div className="flex justify-center flex-wrap gap-2 mb-4">
                                <button type="button" onClick={() => setEmail('alice@campus.edu')} className="btn-ghost flex-1">Student</button>
                                <button type="button" onClick={() => setEmail('john@campus.edu')} className="btn-ghost flex-1">Faculty</button>
                                <button type="button" onClick={() => setEmail('jane@campus.edu')} className="btn-ghost flex-1">Admin</button>
                            </div>
                            
                            <button type="button" onClick={handleSeedDB} className="w-full text-xs text-slate-400 hover:text-white transition-colors py-2 bg-transparent rounded-lg hover:bg-white/5 border border-transparent hover:border-border-glass">
                                First time? Seed Mock MongoDB
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div key="progress" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 py-6">
                        <div className="flex justify-center">
                            <AnimatePresence mode="wait">
                                <motion.div 
                                    key={step}
                                    initial={{ scale: 0.8, opacity: 0, rotate: -15 }}
                                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                    exit={{ scale: 0.8, opacity: 0, rotate: 15 }}
                                    transition={{ duration: 0.3 }}
                                    className={`p-4 rounded-full border shadow-lg ${step === steps.length ? 'bg-emerald-verified/20 border-emerald-verified/50 text-emerald-verified' : 'bg-neon-blue/10 border-neon-blue/30 text-neon-blue'}`}
                                >
                                    {steps[Math.min(step - 1, steps.length - 1)]?.icon}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                        <div className="space-y-4">
                            <div className="h-1.5 w-full bg-navy-card-hover rounded-full overflow-hidden relative border border-border-glass">
                                <motion.div 
                                    className="absolute inset-y-0 left-0 bg-neon-blue shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(step / steps.length) * 100}%` }}
                                    transition={{ duration: 0.5 }}
                                ></motion.div>
                            </div>
                            <p className="text-center text-sm text-neon-blue font-mono uppercase tracking-wider">
                                {steps[Math.min(step - 1, steps.length - 1)]?.text}...
                            </p>
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
}
