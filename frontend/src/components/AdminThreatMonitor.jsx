import React from 'react';
import { motion } from 'framer-motion';
import { Server, Terminal } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function AdminThreatMonitor() {
    const logs = [
        "[09:12:44] [ZTA-CORE] Tunnel tun0 initializing with protocol v2.1...",
        "[09:12:44] [ZTA-CORE] INFO: Tunnel tun0 initialized successfully.",
        "[10:04:12] ALLOW: alice@campus.edu (Policy: Student_Access_Segment_A)",
        "[09:15:01] [AUTH] ALLOW: alice@campus.edu verified via Handshake. Trust established.",
        "[09:18:22] [POLICY] ALLOW: Traffic from 10.8.0.2 routed to Academic_Subnet_A.",
        "[10:05:01] DENY: unknown_host (Policy: Implicit_Deny_Triggered)",
        "[09:24:15] [AUTH] DENY: Failed cryptographic challenge from 192.168.1.105. Device Untrusted.",
        "[09:24:16] [ZTA-CORE] ALERT: Intrusion attempt blocked. Dropping inbound packets.",
        "[09:30:05] [AUTH] ALLOW: jane@campus.edu verified. Elevated administrative privileges granted.",
        "[09:34:11] [ZTA-CORE] Heartbeat pulse received from 3 trusted nodes.",
    ];

    return (
        <motion.div variants={fadeUp} className="glass-card p-6 md:p-8 rounded-2xl col-span-full border-t border-t-red-alert/50 relative overflow-hidden group">
            
            {/* Ambient terminal glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-alert/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-red-alert/10 transition-colors duration-1000"></div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="bg-navy-deep p-2 border border-border-glass rounded-lg shadow-sm">
                        <Terminal size={24} className="text-red-alert" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-white tracking-tight">Threat Monitor</h3>
                        <p className="text-sm text-slate-400 font-mono mt-0.5">SOC Intelligence Terminal</p>
                    </div>
                </div>
                <span className="text-xs px-3 py-1.5 rounded-full bg-red-alert/10 text-red-alert border border-red-alert/20 tracking-widest uppercase font-bold flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-alert animate-pulse-fast"></div>
                    Active Telemetry
                </span>
            </div>
            
            <div className="bg-[#050505] rounded-xl p-5 font-mono text-xs overflow-y-auto h-72 border border-border-glass shadow-inner terminal-scroll relative z-10">
                <div className="text-slate-500 mb-4 whitespace-pre">
                    {"// Campus ZTA Security Operations Center\n// Connecting to live telemetry stream..."}
                </div>
                {logs.map((log, i) => (
                    <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 + 0.5 }}
                        className={`mb-2 leading-relaxed ${log.includes('DENY') || log.includes('ALERT') ? 'text-red-alert/90' : log.includes('ALLOW') ? 'text-emerald-verified' : 'text-slate-400'}`}
                    >
                        {log}
                    </motion.div>
                ))}
                
                {/* Blinking cursor effect at the bottom */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="w-2.5 h-4 bg-neon-blue mt-2 inline-block shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                />
            </div>
        </motion.div>
    );
}
