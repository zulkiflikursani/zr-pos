"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, ShoppingBag, X, Loader2 } from "lucide-react";
import { createClient } from "../utils/supabase/client"; // Pastikan path ini benar
import { User } from "@supabase/supabase-js";

const LoginView = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>("");
  const [authLoading, setAuthLoading] = useState<boolean>(false);

  const router = useRouter();
  const supabase = createClient();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    // Kirim data ke Supabase
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setAuthError("Email atau password tidak valid.");
      setAuthLoading(false);
    } else {
      // Login berhasil, refresh halaman agar Server Component (page.tsx)
      // mendeteksi sesi baru dan langsung menampilkan halaman Home
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center items-center p-4">
      <div className="w-full max-w-md bg-white min-h-[90vh] sm:min-h-0 sm:h-[844px] rounded-[3.5rem] shadow-2xl flex flex-col p-10 animate-in zoom-in duration-500 overflow-hidden relative">
        <div className="flex-1 flex flex-col justify-center">
          <div className="mb-12">
            <div className="w-16 h-16 bg-blue-600 rounded-[2rem] flex items-center justify-center shadow-xl shadow-blue-100 mb-8">
              <ShoppingBag className="text-white" size={32} />
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">
              POS ZR
            </h1>
            <p className="text-slate-400 font-medium leading-relaxed">
              Kelola bisnis Anda dengan mudah melalui sistem kasir modern.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {authError && (
              <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 animate-in slide-in-from-top-2">
                <X
                  size={14}
                  className="bg-red-500 text-white rounded-full p-0.5"
                />
                {authError}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Email Bisnis
              </label>
              <div className="relative group">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors"
                  size={20}
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@poszr.id"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-[1.5rem] py-4.5 pl-12 pr-4 outline-none font-bold text-slate-700 transition-all shadow-inner"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Password
              </label>
              <div className="relative group">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors"
                  size={20}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-[1.5rem] py-4.5 pl-12 pr-12 outline-none font-bold text-slate-700 transition-all shadow-inner"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-[1.8rem] font-black text-lg shadow-xl shadow-blue-100 flex items-center justify-center gap-3 active:scale-[0.98] transition-all"
            >
              {authLoading ? <Loader2 className="animate-spin" /> : "Masuk"}
            </button>
          </form>
        </div>
        <p className="text-[10px] font-bold text-slate-200 uppercase tracking-[0.2em] text-center">
          ZR Tech Ecosystem v1.0
        </p>
      </div>
    </div>
  );
};

export default LoginView;
