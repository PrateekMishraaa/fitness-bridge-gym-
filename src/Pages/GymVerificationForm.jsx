import React from "react";

const GymVerificationForm = () => {
    return (
        <div className="relative min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0e0e] to-[#0d0d0d] flex items-center justify-center p-4 md:p-6 lg:p-8 overflow-hidden">
            {/* Background Aggressive Elements */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-10 left-10 w-64 h-64 bg-orange-600 rounded-full blur-3xl mix-blend-multiply"></div>
                <div className="absolute bottom-10 right-10 w-80 h-80 bg-red-700 rounded-full blur-3xl mix-blend-multiply"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-600 rounded-full blur-3xl mix-blend-multiply"></div>
                {/* Hex pattern overlay */}
                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" opacity="0.05">
                    <defs>
                        <pattern id="hex" width="60" height="52" patternUnits="userSpaceOnUse">
                            <path d="M30 0 L60 15 L60 37 L30 52 L0 37 L0 15 Z" fill="none" stroke="#ff4500" strokeWidth="1"/>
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
                        ⚡ GYM VERIFICATION ⚡
                    </h2>
                    <div className="w-32 h-1 bg-gradient-to-r from-red-600 to-orange-400 mx-auto mt-3 rounded-full shadow-lg shadow-orange-500/50"></div>
                    <p className="text-orange-200/80 text-sm md:text-base mt-3 max-w-lg mx-auto font-medium tracking-wide">
                        "IRON WILL – VERIFY YOUR DOMINANCE"
                    </p>
                    {/* Small plates decoration */}
                    <div className="flex justify-center gap-2 mt-3">
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                    </div>
                </div>

                {/* Form */}
                <form className="space-y-6 md:space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                        {/* Full Name */}
                        <div className="space-y-1.5">
                            <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                Full Name <span className="text-red-500">*</span>
                            </label>
                            <div className="relative group">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-orange-400 group-focus-within:text-red-500 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </span>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 shadow-inner shadow-black/50"
                                />
                            </div>
                        </div>

                        {/* Email Address */}
                        <div className="space-y-1.5">
                            <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                Email Address <span className="text-red-500">*</span>
                            </label>
                            <div className="relative group">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-orange-400 group-focus-within:text-red-500 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </span>
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 shadow-inner shadow-black/50"
                                />
                            </div>
                        </div>

                        {/* Phone Number */}
                        <div className="space-y-1.5">
                            <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                Phone Number <span className="text-red-500">*</span>
                            </label>
                            <div className="relative group">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-orange-400 group-focus-within:text-red-500 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </span>
                                <input
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 shadow-inner shadow-black/50"
                                />
                            </div>
                        </div>

                        {/* Date of Birth */}
                        <div className="space-y-1.5">
                            <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                Date of Birth <span className="text-red-500">*</span>
                            </label>
                            <div className="relative group">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-orange-400 group-focus-within:text-red-500 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </span>
                                <input
                                    type="date"
                                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 [color-scheme:dark] shadow-inner shadow-black/50"
                                />
                            </div>
                        </div>

                        {/* Gym Name */}
                        <div className="space-y-1.5">
                            <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                Gym Name <span className="text-red-500">*</span>
                            </label>
                            <div className="relative group">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-orange-400 group-focus-within:text-red-500 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </span>
                                <input
                                    type="text"
                                    placeholder="Enter your gym name"
                                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 shadow-inner shadow-black/50"
                                />
                            </div>
                        </div>

                        {/* Gym Registration Number */}
                        <div className="space-y-1.5">
                            <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                Registration Number <span className="text-red-500">*</span>
                            </label>
                            <div className="relative group">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-orange-400 group-focus-within:text-red-500 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                                    </svg>
                                </span>
                                <input
                                    type="text"
                                    placeholder="Enter gym registration number"
                                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 shadow-inner shadow-black/50"
                                />
                            </div>
                        </div>

                        {/* Gym Address - Full Width */}
                        <div className="md:col-span-2 space-y-1.5">
                            <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                Gym Address <span className="text-red-500">*</span>
                            </label>
                            <div className="relative group">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-orange-400 group-focus-within:text-red-500 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </span>
                                <input
                                    type="text"
                                    placeholder="Enter your gym's full address"
                                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 shadow-inner shadow-black/50"
                                />
                            </div>
                        </div>

                        {/* ID Proof Upload */}
                        <div className="md:col-span-2 space-y-1.5">
                            <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                Upload ID Proof <span className="text-red-500">*</span>
                            </label>
                            <div className="relative border-2 border-dashed border-orange-600/60 rounded-xl p-6 md:p-8 text-center hover:border-red-500 transition-all duration-300 bg-black/40 shadow-inner shadow-black/50">
                                <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                <div className="flex flex-col items-center justify-center space-y-2">
                                    <svg className="w-12 h-12 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                    </svg>
                                    <p className="text-orange-200 text-sm font-semibold">
                                        Drag & drop or{" "}
                                        <span className="text-red-500 hover:text-red-400 transition-colors">
                                            browse
                                        </span>{" "}
                                        to upload
                                    </p>
                                    <p className="text-slate-500 text-xs">Supported: JPG, PNG, PDF (Max 5MB)</p>
                                </div>
                            </div>
                        </div>

                        {/* Membership Type */}
                        <div className="space-y-1.5">
                            <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                Membership Type <span className="text-red-500">*</span>
                            </label>
                            <div className="relative group">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-orange-400 group-focus-within:text-red-500 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </span>
                                <select className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 appearance-none shadow-inner shadow-black/50">
                                    <option value="" className="bg-black text-orange-300">Select membership type</option>
                                    <option value="basic" className="bg-black text-orange-300">Basic</option>
                                    <option value="standard" className="bg-black text-orange-300">Standard</option>
                                    <option value="premium" className="bg-black text-orange-300">Premium</option>
                                    <option value="elite" className="bg-black text-orange-300">⚡ Elite ⚡</option>
                                </select>
                                <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-orange-400 pointer-events-none">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </span>
                            </div>
                        </div>

                        {/* Verification Status */}
                        <div className="space-y-1.5">
                            <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                Verification Status
                            </label>
                            <div className="flex items-center gap-3 px-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl shadow-inner shadow-black/50">
                                <span className="flex h-3 w-3 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                </span>
                                <span className="text-orange-300 text-sm font-bold tracking-wider uppercase">
                                    Pending Verification
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Terms & Conditions */}
                    <div className="flex items-start gap-3 pt-2">
                        <input
                            type="checkbox"
                            className="mt-1 w-5 h-5 rounded border-orange-700/50 bg-black/50 text-red-600 focus:ring-red-500/60 focus:ring-2 focus:ring-offset-0 transition-all duration-200 cursor-pointer"
                        />
                        <label className="text-orange-200/80 text-sm leading-relaxed font-medium">
                            I confirm that all the information provided is accurate and
                            complete. I agree to the{" "}
                            <span className="text-red-500 font-bold hover:text-red-400 transition-colors cursor-pointer">
                                Terms of Service
                            </span>{" "}
                            and{" "}
                            <span className="text-red-500 font-bold hover:text-red-400 transition-colors cursor-pointer">
                                Privacy Policy
                            </span>
                            .
                        </label>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            className="w-full py-4 px-6 bg-gradient-to-r from-red-700 to-orange-600 hover:from-red-800 hover:to-orange-700 text-white font-black text-base md:text-lg uppercase tracking-widest rounded-xl shadow-lg shadow-red-600/40 hover:shadow-red-600/60 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 border border-orange-400/30"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            Verify & Submit
                        </button>
                        <div className="flex justify-center gap-1 mt-3">
                            <span className="text-slate-500 text-xs">⚡</span>
                            <p className="text-slate-500/80 text-xs tracking-widest">
                                YOUR DATA IS FORGED IN IRON
                            </p>
                            <span className="text-slate-500 text-xs">⚡</span>
                        </div>
                    </div>
                </form>

                {/* Footer with Barbell */}
                <div className="mt-8 pt-6 border-t border-orange-700/30 text-center flex flex-col items-center gap-2">
                    <div className="flex items-center gap-2 opacity-40">
                        <svg className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <rect x="2" y="6" width="4" height="12" rx="1" />
                            <rect x="18" y="6" width="4" height="12" rx="1" />
                            <rect x="6" y="9" width="12" height="6" rx="1" />
                        </svg>
                        <span className="text-slate-500 text-xs font-bold tracking-widest">FITNESS BRIDGE • EST. 2026</span>
                        <svg className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <rect x="2" y="6" width="4" height="12" rx="1" />
                            <rect x="18" y="6" width="4" height="12" rx="1" />
                            <rect x="6" y="9" width="12" height="6" rx="1" />
                        </svg>
                    </div>
                    <p className="text-slate-600/60 text-[10px] tracking-widest uppercase">No pain, no gain – verify like a beast</p>
                </div>
            </div>
        </div>
    );
};

export default GymVerificationForm;