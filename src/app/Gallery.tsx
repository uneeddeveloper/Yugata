import { AppProvider } from "./context/AppContext";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { LoginPage } from "./components/LoginPage";
import { Dashboard } from "./components/Dashboard";
// Admin
import { DataPengguna } from "./components/admin/DataPengguna";
import { DataATK } from "./components/admin/DataATK";
import { DataSupplier } from "./components/admin/DataSupplier";
import { DataStok } from "./components/admin/DataStok";
import { TransaksiPembelian } from "./components/admin/TransaksiPembelian";
import { TransaksiBiaya } from "./components/admin/TransaksiBiaya";
import { LaporanPengeluaran } from "./components/admin/LaporanPengeluaran";
import { LaporanTahunanAdmin } from "./components/admin/LaporanTahunan";
// Pengolah
import { PengajuanKebutuhan } from "./components/pengolah/PengajuanKebutuhan";
import { InputKebutuhan } from "./components/pengolah/InputKebutuhan";
import { DataPersediaan } from "./components/pengolah/DataPersediaan";
import { LaporanKebutuhan } from "./components/pengolah/LaporanKebutuhan";
import { LaporanTahunanPengolah } from "./components/pengolah/LaporanTahunan";
import { DataPengeluaran } from "./components/pengolah/DataPengeluaran";
// Direktur
import { PersetujuanKebutuhan } from "./components/direktur/PersetujuanKebutuhan";
import { PantauLaporan } from "./components/direktur/PantauLaporan";
import { LaporanPembelian } from "./components/direktur/LaporanPembelian";
import { LaporanPengeluaranDirektur } from "./components/direktur/LaporanPengeluaran";
import { LaporanTahunanDirektur } from "./components/direktur/LaporanTahunan";
import { CariLaporan } from "./components/direktur/CariLaporan";
import { PeriksaTransaksi } from "./components/direktur/PeriksaTransaksi";
import { PAGE_TITLES, type Role } from "./types/auth";

const noop = () => {};

const NAMA: Record<Role, string> = {
  admin: "Nila Sella",
  pengolah: "Rizal",
  direktur: "Nistain Odop, S.T.",
};

type Screen = { id: string; role: Role; page: string; node: React.ReactNode };

const SCREENS: Screen[] = [
  // Admin
  { id: "admin-dashboard", role: "admin", page: "dashboard", node: <Dashboard role="admin" /> },
  { id: "admin-pengguna", role: "admin", page: "pengguna", node: <DataPengguna /> },
  { id: "admin-atk", role: "admin", page: "atk", node: <DataATK /> },
  { id: "admin-supplier", role: "admin", page: "supplier", node: <DataSupplier /> },
  { id: "admin-stok", role: "admin", page: "stok", node: <DataStok /> },
  { id: "admin-pembelian", role: "admin", page: "pembelian", node: <TransaksiPembelian /> },
  { id: "admin-biaya", role: "admin", page: "biaya", node: <TransaksiBiaya /> },
  { id: "admin-laporan", role: "admin", page: "laporan", node: <LaporanPengeluaran /> },
  { id: "admin-laporan-tahunan", role: "admin", page: "laporan-tahunan-admin", node: <LaporanTahunanAdmin /> },
  // Pengolah
  { id: "pengolah-dashboard", role: "pengolah", page: "dashboard", node: <Dashboard role="pengolah" /> },
  { id: "pengolah-pengajuan", role: "pengolah", page: "pengajuan", node: <PengajuanKebutuhan namaPengolah={NAMA.pengolah} /> },
  { id: "pengolah-input", role: "pengolah", page: "input-kebutuhan", node: <InputKebutuhan namaPengolah={NAMA.pengolah} /> },
  { id: "pengolah-persediaan", role: "pengolah", page: "persediaan", node: <DataPersediaan /> },
  { id: "pengolah-laporan-kebutuhan", role: "pengolah", page: "laporan-kebutuhan", node: <LaporanKebutuhan /> },
  { id: "pengolah-laporan-tahunan", role: "pengolah", page: "laporan-tahunan-pengolah", node: <LaporanTahunanPengolah /> },
  { id: "pengolah-pengeluaran", role: "pengolah", page: "pengeluaran", node: <DataPengeluaran /> },
  // Direktur
  { id: "direktur-dashboard", role: "direktur", page: "dashboard", node: <Dashboard role="direktur" /> },
  { id: "direktur-persetujuan", role: "direktur", page: "persetujuan", node: <PersetujuanKebutuhan /> },
  { id: "direktur-pantau", role: "direktur", page: "pantau-laporan", node: <PantauLaporan /> },
  { id: "direktur-lap-pembelian", role: "direktur", page: "lap-pembelian", node: <LaporanPembelian /> },
  { id: "direktur-lap-pengeluaran", role: "direktur", page: "lap-pengeluaran", node: <LaporanPengeluaranDirektur /> },
  { id: "direktur-laporan-tahunan", role: "direktur", page: "laporan-tahunan-direktur", node: <LaporanTahunanDirektur /> },
  { id: "direktur-cari-laporan", role: "direktur", page: "cari-laporan", node: <CariLaporan /> },
  { id: "direktur-periksa-transaksi", role: "direktur", page: "periksa-transaksi", node: <PeriksaTransaksi /> },
];

function Frame({ screen }: { screen: Screen }) {
  const title = PAGE_TITLES[screen.page] ?? "Dashboard";
  return (
    <div style={{ width: 1440 }} className="shrink-0">
      <div className="px-2 py-1.5 text-[11px] font-mono text-gray-500 tracking-wide">
        {screen.id}
      </div>
      <div
        data-figma-frame={screen.id}
        className="flex bg-gray-100 border border-gray-300 overflow-hidden"
        style={{ minHeight: 900 }}
      >
        <Sidebar activePage={screen.page} onNavigate={noop} onLogout={noop} role={screen.role} nama={NAMA[screen.role]} />
        <div className="flex-1 flex flex-col">
          <Topbar title={title} nama={NAMA[screen.role]} role={screen.role} />
          <main className="p-6 flex-1">{screen.node}</main>
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <AppProvider>
      <div className="flex flex-col items-start gap-12 bg-white p-8">
        {/* Login */}
        <div style={{ width: 1440 }} className="shrink-0">
          <div className="px-2 py-1.5 text-[11px] font-mono text-gray-500 tracking-wide">login</div>
          <div data-figma-frame="login" className="border border-gray-300 overflow-hidden" style={{ minHeight: 900 }}>
            <LoginPage onLogin={noop} />
          </div>
        </div>
        {SCREENS.map((s) => (
          <Frame key={s.id} screen={s} />
        ))}
      </div>
    </AppProvider>
  );
}
