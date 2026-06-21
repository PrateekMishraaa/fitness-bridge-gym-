import React, { useEffect, useState } from "react";
import axios from "axios";

const GymVerificationData = () => {
    const [clientData, setClientData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await axios.get('http://localhost:5000/api/client-data');
                console.log('Fetched data:', response.data);
                // Assuming API returns { clientData: [...] }
                const data = response.data.clientData || response.data || [];
                setClientData(data);
                setError(null);
            } catch (error) {
                console.error('Fetch error:', error);
                setError(error.response?.data?.message || 'Failed to load client data.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Helper to format date
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0e0e] to-[#0d0d0d] p-4 md:p-6 lg:p-8 overflow-hidden">
            {/* Background Elements (same as before) */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-10 left-10 w-64 h-64 bg-orange-600 rounded-full blur-3xl mix-blend-multiply"></div>
                <div className="absolute bottom-10 right-10 w-80 h-80 bg-red-700 rounded-full blur-3xl mix-blend-multiply"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-600 rounded-full blur-3xl mix-blend-multiply"></div>
                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" opacity="0.05">
                    <defs>
                        <pattern id="hex" width="60" height="52" patternUnits="userSpaceOnUse">
                            <path d="M30 0 L60 15 L60 37 L30 52 L0 37 L0 15 Z" fill="none" stroke="#ff4500" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#hex)" />
                </svg>
            </div>

            {/* Main Container */}
            <div className="relative max-w-7xl mx-auto">
                {/* Header (same) */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-red-600 to-orange-500 shadow-lg shadow-orange-600/50 mb-4 border-2 border-orange-300 relative">
                        <svg className="w-10 h-10 md:w-12 md:h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="4" width="4" height="16" rx="1" />
                            <rect x="18" y="4" width="4" height="16" rx="1" />
                            <rect x="6" y="9" width="12" height="6" rx="1" fill="currentColor" fillOpacity="0.3" />
                            <circle cx="8" cy="12" r="1.5" fill="currentColor" />
                            <circle cx="16" cy="12" r="1.5" fill="currentColor" />
                        </svg>
                    </div>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-500 to-orange-400 tracking-tight uppercase">
                        Fitness Bridge
                    </h1>
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white/90 tracking-wide mt-1">
                        ⚡ VERIFIED MEMBERS ⚡
                    </h2>
                    <div className="w-32 h-1 bg-gradient-to-r from-red-600 to-orange-400 mx-auto mt-3 rounded-full shadow-lg shadow-orange-500/50"></div>
                    <p className="text-orange-200/80 text-sm md:text-base mt-3 max-w-lg mx-auto font-medium tracking-wide">
                        "IRON WILL – YOUR VERIFIED COMMUNITY"
                    </p>
                    <div className="flex justify-center gap-2 mt-3">
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                    </div>
                </div>

                {/* Loading / Error / Data */}
                {loading && (
                    <div className="flex justify-center items-center py-20">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-orange-300 font-bold tracking-widest uppercase text-sm">Loading iron data...</p>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="bg-red-900/30 border border-red-500/50 rounded-xl p-6 text-center max-w-2xl mx-auto">
                        <p className="text-red-300 font-bold uppercase tracking-wider">⚠️ {error}</p>
                        <button 
                            onClick={() => window.location.reload()}
                            className="mt-4 px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition"
                        >
                            Retry
                        </button>
                    </div>
                )}

                {!loading && !error && clientData.length === 0 && (
                    <div className="bg-black/40 border border-orange-700/30 rounded-xl p-8 text-center max-w-2xl mx-auto">
                        <p className="text-orange-300 font-bold text-lg uppercase">No verified members yet.</p>
                        <p className="text-slate-400 text-sm mt-2">Be the first to get verified!</p>
                    </div>
                )}

                {!loading && !error && clientData.length > 0 && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                        {clientData.map((client, index) => (
                            <div 
                                key={client._id || index}
                                className="bg-black/80 backdrop-blur-xl backdrop-saturate-150 rounded-3xl shadow-2xl shadow-orange-600/20 border border-orange-700/40 p-6 md:p-8 transition-all duration-300 hover:shadow-orange-600/40 hover:scale-[1.01]"
                            >
                                {/* Verified Badge */}
                                <div className="flex justify-center mb-4">
                                    <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-gradient-to-r from-red-600/30 to-orange-500/30 border border-orange-400/50 rounded-full shadow-lg shadow-red-500/20">
                                        <span className="flex h-3 w-3 relative">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400"></span>
                                        </span>
                                        <span className="text-orange-200 font-bold tracking-widest uppercase text-xs">
                                            Verified
                                        </span>
                                        <span className="text-orange-400 font-mono text-xs">#{client.rollNo || 'N/A'}</span>
                                    </div>
                                </div>

                                {/* Data Grid (smaller) */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                                    <div className="bg-black/40 border border-orange-700/30 rounded-xl p-3 shadow-inner shadow-black/50">
                                        <label className="block text-orange-400/70 text-[10px] font-bold tracking-widest uppercase">Full Name</label>
                                        <p className="text-white font-bold text-base tracking-wide">
                                            {client.firstName || ''} {client.lastName || ''}
                                        </p>
                                    </div>
                                    <div className="bg-black/40 border border-orange-700/30 rounded-xl p-3 shadow-inner shadow-black/50">
                                        <label className="block text-orange-400/70 text-[10px] font-bold tracking-widest uppercase">Roll No</label>
                                        <p className="text-white font-bold text-base tracking-wide">{client.rollNo || 'N/A'}</p>
                                    </div>
                                    <div className="bg-black/40 border border-orange-700/30 rounded-xl p-3 shadow-inner shadow-black/50">
                                        <label className="block text-orange-400/70 text-[10px] font-bold tracking-widest uppercase">Email</label>
                                        <p className="text-white font-bold text-sm tracking-wide truncate">{client.email || 'N/A'}</p>
                                    </div>
                                    <div className="bg-black/40 border border-orange-700/30 rounded-xl p-3 shadow-inner shadow-black/50">
                                        <label className="block text-orange-400/70 text-[10px] font-bold tracking-widest uppercase">Mobile</label>
                                        <p className="text-white font-bold text-base tracking-wide">{client.mobile || 'N/A'}</p>
                                    </div>
                                    <div className="sm:col-span-2 bg-black/40 border border-orange-700/30 rounded-xl p-3 shadow-inner shadow-black/50">
                                        <label className="block text-orange-400/70 text-[10px] font-bold tracking-widest uppercase">Address</label>
                                        <p className="text-white font-bold text-sm tracking-wide">{client.address || 'N/A'}</p>
                                    </div>
                                    <div className="sm:col-span-2 bg-black/40 border border-orange-700/30 rounded-xl p-3 shadow-inner shadow-black/50 text-center">
                                        <label className="block text-orange-400/70 text-[10px] font-bold tracking-widest uppercase">Verified On</label>
                                        <p className="text-orange-300 font-bold text-sm tracking-wide flex items-center justify-center gap-2">
                                            <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            {formatDate(client.createdAt) || formatDate(client.updatedAt) || 'N/A'}
                                        </p>
                                    </div>
                                </div>

                                {/* Aadhar Images */}
                                <div className="grid grid-cols-2 gap-3 mt-4">
                                    <div className="bg-black/40 border border-orange-700/30 rounded-xl p-2 text-center">
                                        <label className="block text-orange-400/70 text-[10px] font-bold tracking-widest uppercase mb-1">Aadhar Front</label>
                                        <img
                                            src={client.aadharFront || 'https://via.placeholder.com/300x200?text=NO+IMAGE'}
                                            alt="Aadhar Front"
                                            className="w-full max-h-32 object-contain rounded-lg border border-orange-500/30 shadow-lg"
                                            onError={(e) => (e.target.src = "https://via.placeholder.com/300x200?text=UPLOAD+FAILED")}
                                        />
                                    </div>
                                    <div className="bg-black/40 border border-orange-700/30 rounded-xl p-2 text-center">
                                        <label className="block text-orange-400/70 text-[10px] font-bold tracking-widest uppercase mb-1">Aadhar Back</label>
                                        <img
                                            src={client.aadharBack || 'https://via.placeholder.com/300x200?text=NO+IMAGE'}
                                            alt="Aadhar Back"
                                            className="w-full max-h-32 object-contain rounded-lg border border-orange-500/30 shadow-lg"
                                            onError={(e) => (e.target.src = "https://via.placeholder.com/300x200?text=UPLOAD+FAILED")}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default GymVerificationData;