import React, { useState } from "react";
import axios from "axios";
import { Toaster, toast } from "react-hot-toast";

const GymVerificationForm = () => {
    const [formData, setFormData] = useState({
        rollNo: "",
        firstName: "",
        lastName: "",
        email: "",
        mobile: "",
        address: "",
    });
    const [aadharFront, setAadharFront] = useState(null);
    const [aadharBack, setAadharBack] = useState(null);

    console.log('Form data:', formData);
    console.log('Aadhar Front:', aadharFront);
    console.log('Aadhar Back:', aadharBack);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        if (name === 'aadharFront') {
            setAadharFront(files[0]);
        } else if (name === 'aadharBack') {
            setAadharBack(files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate all fields
        if (!formData.rollNo || !formData.firstName || !formData.lastName || 
            !formData.email || !formData.mobile || !formData.address) {
            return toast.error('All text fields are required');
        }
        if (!aadharFront) {
            return toast.error('Aadhar Front image is required');
        }
        if (!aadharBack) {
            return toast.error('Aadhar Back image is required');
        }

        // Create FormData
        const data = new FormData();
        data.append('rollNo', formData.rollNo);
        data.append('firstName', formData.firstName);
        data.append('lastName', formData.lastName);
        data.append('email', formData.email);
        data.append('mobile', formData.mobile);
        data.append('address', formData.address);
        data.append('aadharFront', aadharFront);
        data.append('aadharBack', aadharBack);

        try {
            const response = await axios.post('http://localhost:5000/api/register', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            console.log('Response:', response.data);
            toast.success('Client Verification process has been done! Welcome to verified Customer in Fitness Bridge Gym');
            // Optionally reset form
            setFormData({ rollNo: "", firstName: "", lastName: "", email: "", mobile: "", address: "" });
            setAadharFront(null);
            setAadharBack(null);
        } catch (error) {
            console.error('Error:', error);
            const msg = error.response?.data?.message || 'Internal server error';
            toast.error(msg);
        }
    };

    return (
        <>
            <div className="relative min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0e0e] to-[#0d0d0d] flex items-center justify-center p-4 md:p-6 lg:p-8 overflow-hidden">
                {/* Background elements (same as before) */}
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
                    {/* Decorative Barbell SVG - same as before */}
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
                        <div className="flex justify-center gap-2 mt-3">
                            <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                            <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                            <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                            <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                            <div className="w-3 h-3 rounded-full bg-gradient-to-b from-orange-400 to-red-600 shadow-md"></div>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                            {/* Roll No */}
                            <div className="space-y-1.5">
                                <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                    Roll No <span className="text-red-500">*</span>
                                </label>
                                <div className="relative group">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-orange-400 group-focus-within:text-red-500 transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </span>
                                    <input
                                        type="text"
                                        name="rollNo"
                                        value={formData.rollNo}
                                        onChange={handleChange}
                                        placeholder="Enter your Roll no"
                                        className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 shadow-inner shadow-black/50"
                                    />
                                </div>
                            </div>

                            {/* First Name */}
                            <div className="space-y-1.5">
                                <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                    First Name <span className="text-red-500">*</span>
                                </label>
                                <div className="relative group">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-orange-400 group-focus-within:text-red-500 transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </span>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        placeholder="Enter your first name"
                                        className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 shadow-inner shadow-black/50"
                                    />
                                </div>
                            </div>

                            {/* Last Name */}
                            <div className="space-y-1.5">
                                <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                    Last Name <span className="text-red-500">*</span>
                                </label>
                                <div className="relative group">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-orange-400 group-focus-within:text-red-500 transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </span>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        placeholder="Enter your Last name"
                                        className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 shadow-inner shadow-black/50"
                                    />
                                </div>
                            </div>

                            {/* Email */}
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
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email address"
                                        className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 shadow-inner shadow-black/50"
                                    />
                                </div>
                            </div>

                            {/* Mobile */}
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
                                        name="mobile"
                                        value={formData.mobile}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                        className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 shadow-inner shadow-black/50"
                                    />
                                </div>
                            </div>

                            {/* Address - full width */}
                            <div className="md:col-span-2 space-y-1.5">
                                <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                    Address <span className="text-red-500">*</span>
                                </label>
                                <div className="relative group">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-orange-400 group-focus-within:text-red-500 transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </span>
                                    <textarea
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder="Enter your Address"
                                        rows="2"
                                        className="w-full pl-10 pr-4 py-3 bg-black/50 border border-orange-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/80 focus:border-transparent transition-all duration-300 shadow-inner shadow-black/50 resize-y"
                                    />
                                </div>
                            </div>

                            {/* Aadhar Front Upload */}
                            <div className="md:col-span-2 space-y-1.5">
                                <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                    Aadhar Front <span className="text-red-500">*</span>
                                </label>
                                <div className="relative border-2 border-dashed border-orange-600/60 rounded-xl p-6 md:p-8 text-center hover:border-red-500 transition-all duration-300 bg-black/40 shadow-inner shadow-black/50">
                                    <input
                                        type="file"
                                        name="aadharFront"
                                        onChange={handleFileChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        accept="image/*,application/pdf"
                                    />
                                    <div className="flex flex-col items-center justify-center space-y-2">
                                        <svg className="w-12 h-12 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                        </svg>
                                        <p className="text-orange-200 text-sm font-semibold">
                                            {aadharFront ? aadharFront.name : 'Upload Aadhar Front'}
                                        </p>
                                        <p className="text-slate-500 text-xs">Supported: JPG, PNG, PDF (Max 5MB)</p>
                                    </div>
                                </div>
                            </div>

                            {/* Aadhar Back Upload */}
                            <div className="md:col-span-2 space-y-1.5">
                                <label className="block text-orange-200 text-sm font-bold tracking-widest uppercase">
                                    Aadhar Back <span className="text-red-500">*</span>
                                </label>
                                <div className="relative border-2 border-dashed border-orange-600/60 rounded-xl p-6 md:p-8 text-center hover:border-red-500 transition-all duration-300 bg-black/40 shadow-inner shadow-black/50">
                                    <input
                                        type="file"
                                        name="aadharBack"
                                        onChange={handleFileChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        accept="image/*,application/pdf"
                                    />
                                    <div className="flex flex-col items-center justify-center space-y-2">
                                        <svg className="w-12 h-12 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                        </svg>
                                        <p className="text-orange-200 text-sm font-semibold">
                                            {aadharBack ? aadharBack.name : 'Upload Aadhar Back'}
                                        </p>
                                        <p className="text-slate-500 text-xs">Supported: JPG, PNG, PDF (Max 5MB)</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Terms & Conditions */}
                        <div className="flex items-start gap-3 pt-2">
                            <input
                                type="checkbox"
                                className="mt-1 w-5 h-5 rounded border-orange-700/50 bg-black/50 text-red-600 focus:ring-red-500/60 focus:ring-2 focus:ring-offset-0 transition-all duration-200 cursor-pointer"
                                required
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
                                </span>.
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

                    {/* Footer */}
                    <div className="mt-8 pt-6 border-t border-orange-700/30 text-center flex flex-col items-center gap-2">
                        <div className="flex items-center gap-2 opacity-40">
                            <svg className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <rect x="2" y="6" width="4" height="12" rx="1" />
                                <rect x="18" y="6" width="4" height="12" rx="1" />
                                <rect x="6" y="9" width="12" height="6" rx="1" />
                            </svg>
                            <span className="text-slate-500 text-xs font-bold tracking-widest">
                                FITNESS BRIDGE • EST. 2026
                            </span>
                            <svg className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <rect x="2" y="6" width="4" height="12" rx="1" />
                                <rect x="18" y="6" width="4" height="12" rx="1" />
                                <rect x="6" y="9" width="12" height="6" rx="1" />
                            </svg>
                        </div>
                        <p className="text-slate-600/60 text-[10px] tracking-widest uppercase">
                            No pain, no gain – verify like a beast
                        </p>
                    </div>
                </div>
            </div>
            <Toaster position="top-center" />
        </>
    );
};

export default GymVerificationForm;