import React from "react";

const GymVerificationData = ({ clientData }) => {
    // Fallback dummy data if no prop is passed (for UI preview)
    const data = clientData || {
        rollNo: "FB2026-001",
        firstName: "RAGHAV",
        lastName: "SINGH",
        email: "raghav.singh@fitmail.com",
        mobile: "+91 98765 43210",
        address: "123, Iron Paradise, Near Powerhouse, Delhi - 110001",
        aadharFront: "https://via.placeholder.com/300x200?text=AADHAR+FRONT",
        aadharBack: "https://via.placeholder.com/300x200?text=AADHAR+BACK",
        verifiedAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    };

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0e0e] to-[#0d0d0d] flex items-center justify-center p-4 md:p-6 lg:p-8 overflow-hidden">
            {/* Background Aggressive Elements */}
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

            {/* Main Card */}
            <div className="relative w-full max-w-4xl bg-black/80 backdrop-blur-xl backdrop-saturate-150 rounded-3xl shadow-2xl shadow-orange-600/20 border border-orange-700/40 p-6 md:p-8 lg:p-10 transition-all duration-300 hover:shadow-orange-600/40">
                {/* Decorative Barbell SVG Top */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-32 h-6 opacity-60">
                    <svg viewBox="0 0 120 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="0" y="8" width="20" height="4" rx="2" fill="#ff4500" />
                        <rect x="100" y="8" width="20" height="4" rx="2" fill="#ff4500" />
                        <rect x="15" y="7" width="90" height="6" rx="3" fill="#888" />
                        <circle cx="28" cy="10" r="8" fill="#666" stroke="#ff4500" strokeWidth="1.5" />
                        <circle cx="92" cy="10" r="8" fill="#666" stroke="#ff4500" strokeWidth="1.5" />
                        <circle cx="28" cy="10" r="4" fill="#888" />
                        <circle cx="92" cy="10" r="4" fill="#888" />
                    </svg>
                </div>

                {/* Header */}
                <div className="text-center mb-8 md:mb-10">
                    <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-red-600 to-orange-500 shadow-lg shadow-orange-600/50 mb-4 border-2 border-orange-300 relative">
                        {/* Dumbbell Icon */}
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
                        ⚡ VERIFICATION SUCCESS ⚡
                    </h2>
                    <div className="w-32 h-1 bg-gradient-to-r from-red-600 to-orange-400 mx-auto mt-3 rounded-full shadow-lg shadow-orange-500/50"></div>
                    <p className="text-orange-200/80 text-sm md:text-base mt-3 max-w-lg mx-auto font-medium tracking-wide">
                        "IRON WILL – YOU ARE NOW VERIFIED"
                    </p>
                    <div className="flex justify-center gap-2 mt-3">
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                    </div>
                </div>

                {/* Client Data */}
                <div className="space-y-6 md:space-y-8">
                    {/* Verified Badge */}
                    <div className="flex justify-center">
                        <div className="inline-flex items-center gap-3 px-6 py-2 bg-gradient-to-r from-red-600/30 to-orange-500/30 border border-orange-400/50 rounded-full shadow-lg shadow-red-500/20">
                            <span className="flex h-3 w-3 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400"></span>
                            </span>
                            <span className="text-orange-200 font-bold tracking-widest uppercase text-sm">
                                Verified Member
                            </span>
                            <span className="text-orange-400 font-mono text-sm">#{data.rollNo}</span>
                        </div>
                    </div>

                    {/* Data Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                        {/* Full Name */}
                        <div className="bg-black/40 border border-orange-700/30 rounded-xl p-4 shadow-inner shadow-black/50">
                            <label className="block text-orange-400/70 text-xs font-bold tracking-widest uppercase mb-1">Full Name</label>
                            <p className="text-white font-bold text-lg tracking-wide">
                                {data.firstName} {data.lastName}
                            </p>
                        </div>

                        {/* Roll No */}
                        <div className="bg-black/40 border border-orange-700/30 rounded-xl p-4 shadow-inner shadow-black/50">
                            <label className="block text-orange-400/70 text-xs font-bold tracking-widest uppercase mb-1">Roll No</label>
                            <p className="text-white font-bold text-lg tracking-wide">{data.rollNo}</p>
                        </div>

                        {/* Email */}
                        <div className="bg-black/40 border border-orange-700/30 rounded-xl p-4 shadow-inner shadow-black/50">
                            <label className="block text-orange-400/70 text-xs font-bold tracking-widest uppercase mb-1">Email Address</label>
                            <p className="text-white font-bold text-lg tracking-wide">{data.email}</p>
                        </div>

                        {/* Mobile */}
                        <div className="bg-black/40 border border-orange-700/30 rounded-xl p-4 shadow-inner shadow-black/50">
                            <label className="block text-orange-400/70 text-xs font-bold tracking-widest uppercase mb-1">Phone Number</label>
                            <p className="text-white font-bold text-lg tracking-wide">{data.mobile}</p>
                        </div>

                        {/* Address - Full Width */}
                        <div className="md:col-span-2 bg-black/40 border border-orange-700/30 rounded-xl p-4 shadow-inner shadow-black/50">
                            <label className="block text-orange-400/70 text-xs font-bold tracking-widest uppercase mb-1">Address</label>
                            <p className="text-white font-bold text-lg tracking-wide">{data.address}</p>
                        </div>

                        {/* Verification Date */}
                        <div className="md:col-span-2 bg-black/40 border border-orange-700/30 rounded-xl p-4 shadow-inner shadow-black/50 text-center">
                            <label className="block text-orange-400/70 text-xs font-bold tracking-widest uppercase mb-1">Verified On</label>
                            <p className="text-orange-300 font-bold text-lg tracking-wide flex items-center justify-center gap-2">
                                <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                {data.verifiedAt}
                            </p>
                        </div>
                    </div>

                    {/* Aadhar Images */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                        <div className="bg-black/40 border border-orange-700/30 rounded-xl p-4 shadow-inner shadow-black/50 text-center">
                            <label className="block text-orange-400/70 text-xs font-bold tracking-widest uppercase mb-2">Aadhar Front</label>
                            <img
                                src={data.aadharFront}
                                alt="Aadhar Front"
                                className="w-full max-h-48 object-contain rounded-lg border border-orange-500/30 shadow-lg"
                                onError={(e) => (e.target.src = "https://via.placeholder.com/300x200?text=AADHAR+FRONT+UPLOADED")}
                            />
                        </div>
                        <div className="bg-black/40 border border-orange-700/30 rounded-xl p-4 shadow-inner shadow-black/50 text-center">
                            <label className="block text-orange-400/70 text-xs font-bold tracking-widest uppercase mb-2">Aadhar Back</label>
                            <img
                                src={data.aadharBack}
                                alt="Aadhar Back"
                                className="w-full max-h-48 object-contain rounded-lg border border-orange-500/30 shadow-lg"
                                onError={(e) => (e.target.src = "https://via.placeholder.com/300x200?text=AADHAR+BACK+UPLOADED")}
                            />
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 pt-6 border-t border-orange-700/30 flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="px-8 py-3 bg-gradient-to-r from-red-700 to-orange-600 hover:from-red-800 hover:to-orange-700 text-white font-bold uppercase tracking-widest rounded-xl shadow-lg shadow-red-600/40 hover:shadow-red-600/60 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 border border-orange-400/30">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        Download PDF
                    </button>
                    <button className="px-8 py-3 bg-transparent border-2 border-orange-500/60 hover:border-orange-400 hover:bg-orange-500/10 text-orange-300 font-bold uppercase tracking-widest rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Print
                    </button>
                </div>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t border-orange-700/30 text-center flex flex-col items-center gap-2">
                    <div className="flex items-center gap-2 opacity-40">
                        <svg className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <rect x="2" y="6" width="4" height="12" rx="1" />
                            <rect x="18" y="6" width="4" height="12" rx="1" />
                            <rect x="6" y="9" width="12" height="6" rx="1" />
                        </svg>
                        <span className="text-slate-500 text-xs font-bold tracking-widest">FITNESS BRIDGE • VERIFIED MEMBER</span>
                        <svg className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <rect x="2" y="6" width="4" height="12" rx="1" />
                            <rect x="18" y="6" width="4" height="12" rx="1" />
                            <rect x="6" y="9" width="12" height="6" rx="1" />
                        </svg>
                    </div>
                    <p className="text-slate-600/60 text-[10px] tracking-widest uppercase">This is your official verification – print it, frame it, own it.</p>
                </div>
            </div>
        </div>
    );
};

export default GymVerificationData