import { useState } from "react";
import { Eye, EyeOff, AlertCircle, User, Lock } from "lucide-react";
import logoImg from "../../imports/yugata-arsitek-.png";
import { USERS, ROLE_LABEL, ROLE_COLOR, type User as UserType } from "../types/auth";

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Username dan password tidak boleh kosong.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const user = USERS.find(
        (u) => u.username === username && u.password === password
      );
      if (user) {
        onLogin(user);
      } else {
        setError("Username atau password yang Anda masukkan salah. Silakan periksa kembali dan coba lagi.");
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left foto gedung */}
      <div
        className="w-1/2 relative flex flex-col items-center justify-end pb-16"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1515263487990-61b07816b324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
        <div className="relative z-10 flex flex-col items-center gap-3 text-center px-8">
          <img src={logoImg} alt="Yugata Arsitek" className="w-36 object-contain drop-shadow-lg" />
          <div className="text-white mt-2">
            <p className="text-xs tracking-[0.25em] uppercase text-white/70">Biro Arsitektur Pontianak</p>
            <div className="mt-3 border-t border-white/30 pt-3">
              <p className="text-[11px] tracking-widest uppercase text-white/80 font-light leading-relaxed">
                Sistem Informasi Akuntansi<br />Pencatatan dan Pelaporan Biaya ATK
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="w-1/2 flex items-center justify-center bg-white px-14">
        <div className="w-full max-w-sm">
          {/* Logo kecil */}
          <div className="flex flex-col items-center mb-8">
            <img src={logoImg} alt="Yugata Arsitek" className="w-16 object-contain mb-4" />
            <h2 className="text-xl font-bold text-gray-800">Masuk ke Sistem</h2>
            <p className="text-xs text-gray-400 mt-1 text-center">
              Sistem Informasi Akuntansi ATK<br />Yugata Arsitek
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Username */}
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block">Username</label>
              <div className="relative">
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Masukkan username"
                  value={username}
                  onChange={(e) => { setUsername(e.target.value); setError(""); }}
                  className={`w-full border rounded-lg pl-9 pr-3 py-2.5 text-sm outline-none transition-colors ${
                    error ? "border-red-400 focus:border-red-500 bg-red-50/30" : "border-gray-300 focus:border-purple-500"
                  }`}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block">Password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  className={`w-full border rounded-lg pl-9 pr-10 py-2.5 text-sm outline-none transition-colors ${
                    error ? "border-red-400 focus:border-red-500 bg-red-50/30" : "border-gray-300 focus:border-purple-500"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5">
                <AlertCircle size={15} className="text-red-500 mt-0.5 shrink-0" />
                <p className="text-red-600 text-xs leading-relaxed">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-1 bg-purple-700 hover:bg-purple-800 disabled:bg-purple-400 text-white text-sm py-2.5 rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Memverifikasi...
                </>
              ) : "Masuk"}
            </button>
          </form>

          {/* Petunjuk akun */}
          <div className="mt-8 border-t pt-5">
            <p className="text-[10px] text-gray-400 mb-2 font-medium uppercase tracking-wide">Akun Tersedia</p>
            <div className="flex flex-col divide-y divide-gray-100">
              {USERS.map((u) => (
                <button
                  key={u.username}
                  type="button"
                  onClick={() => { setUsername(u.username); setPassword(u.password); setError(""); }}
                  className="text-left px-2 py-3 hover:bg-gray-50 transition-colors"
                >
                  <p className="text-sm text-gray-700">{ROLE_LABEL[u.role]}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
