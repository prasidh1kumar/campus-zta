import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, File, Download, ShieldCheck, Users, Briefcase } from 'lucide-react';
import { api } from '../api';
import Sidebar from '../components/Sidebar';
import DashboardHeader from '../components/DashboardHeader';

const fadeUp = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const SkeletonLoader = () => (
    <div className="animate-pulse space-y-4">
        <div className="h-16 bg-navy-card/50 rounded-xl w-full"></div>
        <div className="h-16 bg-navy-card/50 rounded-xl w-full"></div>
        <div className="h-16 bg-navy-card/50 rounded-xl w-full"></div>
    </div>
);

export default function SecureStorage({ user, setAuth }) {
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const fileInputRef = useRef(null);

    const fetchFiles = () => {
        setLoading(true);
        api.get('/files')
            .then(res => {
                setFiles(res.data.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchFiles();
    }, []);

    const handleFileSelect = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);
        formData.append('uploadedByEmail', user.email);

        setUploading(true);
        try {
            await api.post('/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            fetchFiles(); // Refresh list
        } catch (err) {
            alert("Upload failed: " + (err.response?.data?.error || err.message));
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const handleDownload = (file) => {
        const downloadUrl = `http://localhost:5000/api/download/${file.filename}`;
        
        // Use fetch with the tunnel header to verify auth for downloading
        fetch(downloadUrl, {
            headers: { 'X-ZTA-Tunnel': 'SECURE' }
        })
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.blob();
        })
        .then(blob => {
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = file.originalName;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
        })
        .catch(error => {
            console.error('Download error:', error);
            alert("Failed to download file through secure tunnel.");
        });
    };

    return (
        <div className="flex h-screen bg-navy-deep bg-grid-pattern overflow-hidden">
            <Sidebar user={user} onLogout={() => setAuth(null)} isMobileOpen={isMobileOpen} />
            
            {isMobileOpen && (
                <div className="fixed inset-0 bg-navy-deep/80 z-30 md:hidden backdrop-blur-sm" onClick={() => setIsMobileOpen(false)}></div>
            )}

            <div className="flex-1 flex flex-col relative z-20 w-full overflow-hidden">
                <DashboardHeader user={user} onMenuClick={() => setIsMobileOpen(true)} />
                
                <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-10 terminal-scroll relative z-10">
                    <div className="max-w-5xl mx-auto space-y-8 relative">
                        
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-2">
                            <div>
                                <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Secure Storage Enclave</h2>
                                <p className="text-slate-400">Encrypted file drops via validated ZTA sessions.</p>
                            </div>
                            
                            <button 
                                onClick={() => fileInputRef.current?.click()}
                                disabled={uploading}
                                className="btn-neon w-auto flex items-center gap-2 whitespace-nowrap"
                            >
                                <UploadCloud size={20} />
                                {uploading ? 'Encrypting...' : 'Upload File to Vault'}
                            </button>
                            <input 
                                type="file" 
                                className="hidden" 
                                ref={fileInputRef} 
                                onChange={handleFileSelect} 
                            />
                        </div>

                        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="glass-card p-0 rounded-2xl overflow-hidden">
                            <div className="p-6 md:p-8 border-b border-border-glass bg-navy-card/40">
                                <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                                    <ShieldCheck size={20} className="text-neon-blue" />
                                    Vault Contents
                                </h3>
                            </div>
                            
                            <div className="overflow-x-auto bg-navy-deep/30">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-border-glass bg-navy-card/80 text-xs font-semibold text-slate-400 uppercase tracking-widest">
                                            <th className="p-4 md:px-8">File Name</th>
                                            <th className="p-4 md:px-8 hidden sm:table-cell">Identity (Uploader)</th>
                                            <th className="p-4 md:px-8">Size</th>
                                            <th className="p-4 md:px-8 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border-glass">
                                        {loading ? (
                                            <tr><td colSpan="4" className="p-8"><SkeletonLoader /></td></tr>
                                        ) : files.map(f => (
                                            <tr key={f._id} className="hover:bg-navy-card/50 transition-colors group">
                                                <td className="p-4 md:px-8">
                                                    <div className="flex items-center gap-3">
                                                        <File className="text-neon-blue w-5 h-5" />
                                                        <p className="text-sm font-medium text-white max-w-[200px] truncate" title={f.originalName}>{f.originalName}</p>
                                                    </div>
                                                </td>
                                                <td className="p-4 md:px-8 hidden sm:table-cell">
                                                    <p className="text-sm text-slate-300">{f.uploadedBy?.name}</p>
                                                    <p className="text-xs text-emerald-verified font-mono">{f.uploadedBy?.role}</p>
                                                </td>
                                                <td className="p-4 md:px-8 text-sm text-slate-400 font-mono">
                                                    {(f.size / 1024).toFixed(1)} KB
                                                </td>
                                                <td className="p-4 md:px-8 text-right">
                                                    <button 
                                                        onClick={() => handleDownload(f)}
                                                        className="inline-flex items-center justify-center gap-2 bg-navy-card hover:bg-neon-blue text-neon-blue hover:text-navy-deep border border-neon-blue/30 hover:border-neon-blue font-semibold px-4 py-2 rounded-xl text-xs transition-all shadow-sm active:scale-95"
                                                    >
                                                        <Download size={14} /> Download
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {!loading && files.length === 0 && (
                                            <tr>
                                                <td colSpan="4" className="p-16 text-center text-sm text-slate-500">
                                                    <Briefcase size={32} className="mx-auto mb-4 opacity-30 text-slate-400" />
                                                    <p className="text-lg text-white font-medium mb-1">Vault is empty</p>
                                                    <p>Upload files securely using the button above.</p>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    </div>
                </main>
            </div>
        </div>
    );
}
