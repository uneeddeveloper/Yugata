import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import { LoginPage } from "./components/LoginPage";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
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
import { LaporanTahunanPengolah } from "./components/pengolah/LaporanTahunan";
import { LaporanTahunanDirektur } from "./components/direktur/LaporanTahunan";
// Pengolah
import { PengajuanKebutuhan } from "./components/pengolah/PengajuanKebutuhan";
import { InputKebutuhan } from "./components/pengolah/InputKebutuhan";
import { DataPersediaan } from "./components/pengolah/DataPersediaan";
import { LaporanKebutuhan } from "./components/pengolah/LaporanKebutuhan";
import { DataPengeluaran } from "./components/pengolah/DataPengeluaran";
// Direktur
import { PersetujuanKebutuhan } from "./components/direktur/PersetujuanKebutuhan";
import { PantauLaporan } from "./components/direktur/PantauLaporan";
import { LaporanPembelian } from "./components/direktur/LaporanPembelian";
import { LaporanPengeluaranDirektur } from "./components/direktur/LaporanPengeluaran";
import { CariLaporan } from "./components/direktur/CariLaporan";
import { PeriksaTransaksi } from "./components/direktur/PeriksaTransaksi";
import { PAGE_TITLES, type User } from "./types/auth";

function MainApp() {
  const [user, setUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState("dashboard");

  const handleLogin = (u: User) => { setUser(u); setActivePage("dashboard"); };
  const handleLogout = () => { setUser(null); setActivePage("dashboard"); };

  if (!user) return <LoginPage onLogin={handleLogin} />;

  const renderPage = () => {
    switch (activePage) {
      // Admin
      case "pengguna":      return <DataPengguna />;
      case "atk":           return <DataATK />;
      case "supplier":      return <DataSupplier />;
      case "stok":          return <DataStok />;
      case "pembelian":     return <TransaksiPembelian />;
      case "biaya":         return <TransaksiBiaya />;
      case "laporan":                   return <LaporanPengeluaran />;
      case "laporan-tahunan-admin":     return <LaporanTahunanAdmin />;
      case "laporan-tahunan-pengolah":  return <LaporanTahunanPengolah />;
      case "laporan-tahunan-direktur":  return <LaporanTahunanDirektur />;
      // Pengolah
      case "pengajuan":         return <PengajuanKebutuhan namaPengolah={user.nama} />;
      case "input-kebutuhan":   return <InputKebutuhan namaPengolah={user.nama} />;
      case "persediaan":        return <DataPersediaan />;
      case "laporan-kebutuhan": return <LaporanKebutuhan />;
      case "pengeluaran":       return <DataPengeluaran />;
      // Direktur
      case "persetujuan":       return <PersetujuanKebutuhan />;
      case "pantau-laporan":    return <PantauLaporan />;
      case "lap-pembelian":     return <LaporanPembelian />;
      case "lap-pengeluaran":   return <LaporanPengeluaranDirektur />;
      case "cari-laporan":      return <CariLaporan />;
      case "periksa-transaksi": return <PeriksaTransaksi />;
      // Default
      default: return <Dashboard role={user.role} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar activePage={activePage} onNavigate={setActivePage} onLogout={handleLogout} role={user.role} nama={user.nama} />
      <div className="flex-1 flex flex-col overflow-auto">
        <Topbar title={PAGE_TITLES[activePage] ?? "Dashboard"} nama={user.nama} role={user.role} />
        <main className="p-6 flex-1">{renderPage()}</main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
