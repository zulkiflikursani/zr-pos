import { CheckCircle2, Camera, Mail, Shield } from "lucide-react";
import { User as UserType } from "@supabase/supabase-js";

interface UserData extends UserType {
  name: string;
  role: string;
} // Pastikan path ini benar

// Pastikan path ini benar
export const ProfileView = ({ user }: { user: UserType | null }) => {
  return (
    <div className="flex-1 p-3">
      <h1 className="text-2xl font-bold mb-4">Profil</h1>
      <main className="flex-1 overflow-y-auto bg-slate-50/50 pb-24 md:pb-8">
        <div className="max-w-5xl mx-auto p-0 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-4">
              <div className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-sm border border-slate-200/60 flex flex-col items-center text-center sticky top-0">
                <div className="relative mb-6 group">
                  <div className="w-32 h-32 md:w-44 md:h-44 rounded-full border-[6px] border-slate-50 overflow-hidden shadow-inner">
                    <img
                      src={
                        user?.user_metadata.avatar_url || "/default-avatar.png"
                      }
                      alt="Profile"
                      className="w-full h-full object-cover bg-slate-100"
                    />
                  </div>
                  <button className="absolute bottom-1 right-1 md:bottom-3 md:right-3 w-11 h-11 bg-blue-600 text-white rounded-full border-4 border-white shadow-xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all z-10">
                    <Camera size={18} />
                  </button>
                </div>

                <div className="mb-6">
                  <h2 className="text-xl font-extrabold text-slate-900">
                    {user?.email || "Nama Pengguna"}
                  </h2>
                  <div className="flex items-center justify-center gap-1.5 text-blue-600 bg-blue-50 px-3 py-1 rounded-full mt-2 mx-auto w-fit">
                    <CheckCircle2 size={14} />
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      {user?.role}
                    </span>
                  </div>
                </div>

                <div className="w-full space-y-3">
                  <button className="w-full py-3.5 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 active:scale-[0.98]">
                    Ganti Foto Profil
                  </button>
                  <button className="w-full py-3.5 bg-white text-slate-600 border border-slate-200 rounded-2xl font-bold text-sm hover:bg-slate-50 transition-all active:scale-[0.98]">
                    Hapus Foto
                  </button>
                </div>
              </div>
            </div>

            {/* Form Card */}
            <div className="lg:col-span-8">
              <div className="bg-white p-6 md:p-10 rounded-[2.5rem] shadow-sm border border-slate-200/60">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-sm">
                      <Mail size={22} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 leading-tight">
                        Detail Informasi
                      </h3>
                      <p className="text-xs text-slate-400 font-medium">
                        Informasi ini akan terlihat secara publik
                      </p>
                    </div>
                  </div>
                </div>

                <form
                  className="space-y-6 md:space-y-8"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2.5">
                      <label className="text-[13px] font-bold text-slate-700 ml-1">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        defaultValue={user?.name}
                        className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-[1.25rem] focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all text-slate-800 font-medium"
                      />
                    </div>
                    <div className="space-y-2.5">
                      <label className="text-[13px] font-bold text-slate-700 ml-1">
                        Alamat Email
                      </label>
                      <input
                        type="email"
                        defaultValue={user?.email}
                        className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-[1.25rem] focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all text-slate-800 font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between ml-1">
                      <label className="text-[13px] font-bold text-slate-700">
                        Bio Singkat
                      </label>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Maks. 200 karakter
                      </span>
                    </div>
                    <textarea
                      rows={4}
                      placeholder="Ceritakan sedikit tentang diri Anda..."
                      className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-[1.25rem] focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all text-slate-800 font-medium resize-none"
                    ></textarea>
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-6 pt-6 border-t border-slate-50">
                    <div className="text-center sm:text-left">
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">
                        Terakhir Diubah
                      </p>
                      <p className="text-sm text-slate-600 font-medium">
                        Kemarin, 14:20 WIB
                      </p>
                    </div>
                    <button className="w-full sm:w-auto px-10 py-4 bg-blue-600 text-white rounded-2xl font-extrabold text-sm hover:bg-blue-700 hover:shadow-2xl hover:shadow-blue-200 hover:-translate-y-0.5 transition-all active:translate-y-0 shadow-lg shadow-blue-100">
                      Simpan Profil
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfileView;
