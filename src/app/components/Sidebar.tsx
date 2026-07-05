import { LayoutDashboard, Package, FileText, TrendingDown, BarChart2, LogOut, Users, DollarSign, CheckSquare, ClipboardList } from "lucide-react";
import logoImg from "../../imports/yugata-arsitek-.png";
import { ROLE_LABEL, ROLE_COLOR, type Role } from "../types/auth";

type NavItem = { icon: React.ReactNode; label: string; key: string };

const ALL_NAV: Record<string, NavItem[]> = {
  admin: [
    { icon: <LayoutDashboard size={15} />, label: "Menampilkan Dashboard", key: "dashboard" },
    { icon: <Users size={15} />, label: "Mengelola Data Pengguna", key: "pengguna" },
    { icon: <Package size={15} />, label: "Mengelola Data ATK", key: "atk" },
    { icon: <DollarSign size={15} />, label: "Mengelola Pengeluaran Biaya ATK", key: "biaya" },
    { icon: <CheckSquare size={15} />, label: "Memproses Jurnal", key: "periksa-transaksi" },
    { icon: <BarChart2 size={15} />, label: "Menampilkan Laporan", key: "laporan" },
  ],
  pengolah: [
    { icon: <LayoutDashboard size={15} />, label: "Menampilkan Dashboard", key: "dashboard" },
    { icon: <ClipboardList size={15} />, label: "Mengelola Pengajuan", key: "pengajuan" },
  ],
  direktur: [
    { icon: <LayoutDashboard size={15} />, label: "Menampilkan Dashboard", key: "dashboard" },
    { icon: <ClipboardList size={15} />, label: "Mengelola Pengajuan", key: "persetujuan" },
    { icon: <BarChart2 size={15} />, label: "Menampilkan Laporan", key: "pantau-laporan" },
  ],
};

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  role: Role;
  nama: string;
}

export function Sidebar({ activePage, onNavigate, onLogout, role, nama }: SidebarProps) {
  const navItems = ALL_NAV[role];

  return (
    <aside className="w-56 bg-[#2d1b4e] text-white flex flex-col shrink-0 min-h-screen">
      <div className="flex flex-col items-center py-5 border-b border-purple-900/60">
        <img src={logoImg} alt="Yugata" className="w-20 object-contain bg-white rounded p-1" />
        <p className="text-[10px] text-purple-300 mt-2 text-center leading-tight">
          Sistem Informasi<br />Akuntansi ATK
        </p>
      </div>

      <div className="mx-3 mt-3 mb-1 rounded-lg bg-white/5 px-3 py-2.5 flex items-center gap-2">
        <div className={`w-7 h-7 rounded-full ${ROLE_COLOR[role]} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
          {nama[0]}
        </div>
        <div className="min-w-0">
          <p className="text-xs text-white font-medium truncate">{nama}</p>
          <p className="text-[10px] text-purple-300">{ROLE_LABEL[role]}</p>
        </div>
      </div>

      <nav className="flex flex-col flex-1 mt-2 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => onNavigate(item.key)}
            className={`flex items-center gap-3 px-4 py-2.5 text-xs text-left transition-colors leading-tight ${
              activePage === item.key
                ? "bg-purple-600 text-white border-r-2 border-purple-300"
                : "text-purple-200 hover:bg-purple-800/60"
            }`}
          >
            <span className="shrink-0">{item.icon}</span>
            {item.label}
          </button>
        ))}

        <div className="mt-auto border-t border-purple-900/60 pt-1">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-xs text-left text-red-300 hover:bg-red-900/30 hover:text-white transition-colors"
          >
            <LogOut size={15} />
            Keluar
          </button>
        </div>
      </nav>
    </aside>
  );
}
