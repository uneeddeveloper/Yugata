import { Package, TrendingDown, ShoppingCart, Users, BarChart2, ClipboardList, Archive, CheckSquare } from "lucide-react";
import { type Role } from "../types/auth";
import { useApp } from "../context/AppContext";

const WELCOME: Record<Role, string> = {
  admin: "Selamat datang! Anda memiliki akses penuh ke seluruh modul sistem.",
  pengolah: "Selamat datang! Anda dapat mengelola pengajuan kebutuhan, input kebutuhan, dan memantau persediaan ATK.",
  direktur: "Selamat datang! Anda dapat memantau laporan, menyetujui kebutuhan ATK, dan memeriksa transaksi pengeluaran.",
};

export function Dashboard({ role }: { role: Role }) {
  const { atk, supplier, stok, pembelian, biaya, pengajuan, pengguna } = useApp();

  const totalBiaya = biaya.reduce((s, b) => s + b.total, 0);
  const totalPembelian = pembelian.reduce((s, p) => s + p.total, 0);
  const stokRendah = stok.filter(s => s.stokAkhir < 10).length;
  const pengajuanMenunggu = pengajuan.filter(p => p.status === "Menunggu").length;

  const statsAdmin = [
    { label: "Pengguna", value: pengguna.length, icon: <Users size={20} />, color: "bg-purple-600" },
    { label: "Jenis ATK", value: atk.length, icon: <Package size={20} />, color: "bg-blue-500" },
    { label: "Supplier", value: supplier.length, icon: <ShoppingCart size={20} />, color: "bg-green-500" },
    { label: "Stok Rendah", value: stokRendah, icon: <Archive size={20} />, color: "bg-red-500" },
    { label: "Total Pembelian", value: `Rp ${(totalPembelian / 1000000).toFixed(1)}jt`, icon: <ShoppingCart size={20} />, color: "bg-indigo-500" },
    { label: "Total Biaya", value: `Rp ${(totalBiaya / 1000000).toFixed(1)}jt`, icon: <TrendingDown size={20} />, color: "bg-amber-500" },
    { label: "Transaksi Pembelian", value: pembelian.length, icon: <BarChart2 size={20} />, color: "bg-cyan-500" },
    { label: "Transaksi Biaya", value: biaya.length, icon: <ClipboardList size={20} />, color: "bg-pink-500" },
  ];

  const statsPengolah = [
    { label: "Total Pengajuan", value: pengajuan.length, icon: <ClipboardList size={20} />, color: "bg-blue-500" },
    { label: "Disetujui", value: pengajuan.filter(p => p.status === "Disetujui").length, icon: <CheckSquare size={20} />, color: "bg-green-500" },
    { label: "Menunggu", value: pengajuanMenunggu, icon: <Package size={20} />, color: "bg-yellow-500" },
    { label: "Stok Tersedia", value: stok.reduce((s, i) => s + i.stokAkhir, 0), icon: <Archive size={20} />, color: "bg-purple-600" },
  ];

  const statsDirektur = [
    { label: "Menunggu Persetujuan", value: pengajuanMenunggu, icon: <CheckSquare size={20} />, color: "bg-yellow-500" },
    { label: "Transaksi Pembelian", value: pembelian.length, icon: <ShoppingCart size={20} />, color: "bg-blue-500" },
    { label: "Transaksi Pengeluaran", value: biaya.length, icon: <TrendingDown size={20} />, color: "bg-red-500" },
    { label: "Total Biaya ATK", value: `Rp ${(totalBiaya / 1000000).toFixed(1)}jt`, icon: <BarChart2 size={20} />, color: "bg-purple-600" },
  ];

  const stats = role === "admin" ? statsAdmin : role === "pengolah" ? statsPengolah : statsDirektur;
  const cols = role === "admin" ? "grid-cols-4" : "grid-cols-4";

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-purple-50 border border-purple-200 rounded-lg px-4 py-3 text-xs text-purple-700">
        {WELCOME[role]}
      </div>

      <div className={`grid ${cols} gap-4`}>
        {stats.map(s => (
          <div key={s.label} className={`${s.color} text-white rounded-lg p-4 flex items-center justify-between`}>
            <div>
              <p className="text-xl font-bold leading-tight">{s.value}</p>
              <p className="text-xs mt-1 text-white/90">{s.label}</p>
            </div>
            <div className="opacity-70">{s.icon}</div>
          </div>
        ))}
      </div>

      {/* Tabel terbaru sesuai role */}
      {role === "admin" && (
        <div className="grid grid-cols-2 gap-5">
          <div className="bg-white rounded-lg shadow p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Transaksi Biaya Terbaru</h3>
            <table className="w-full text-xs">
              <thead><tr className="bg-gray-50 text-gray-500">
                {["ID","Barang","Total","Divisi"].map(h => <th key={h} className="text-left px-2 py-2">{h}</th>)}
              </tr></thead>
              <tbody>
                {biaya.slice(-4).reverse().map(b => (
                  <tr key={b.id} className="border-b last:border-0">
                    <td className="px-2 py-2 font-mono text-gray-400 text-[10px]">{b.id}</td>
                    <td className="px-2 py-2 font-medium text-gray-700">{b.barang}</td>
                    <td className="px-2 py-2 text-amber-700">Rp {b.total.toLocaleString("id-ID")}</td>
                    <td className="px-2 py-2 text-gray-500">{b.divisi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-white rounded-lg shadow p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Pembelian Terbaru</h3>
            <table className="w-full text-xs">
              <thead><tr className="bg-gray-50 text-gray-500">
                {["ID","Barang","Supplier","Total"].map(h => <th key={h} className="text-left px-2 py-2">{h}</th>)}
              </tr></thead>
              <tbody>
                {pembelian.slice(-4).reverse().map(p => (
                  <tr key={p.id} className="border-b last:border-0">
                    <td className="px-2 py-2 font-mono text-gray-400 text-[10px]">{p.id}</td>
                    <td className="px-2 py-2 font-medium text-gray-700">{p.barang}</td>
                    <td className="px-2 py-2 text-gray-500">{p.namaSupplier}</td>
                    <td className="px-2 py-2 text-purple-700">Rp {p.total.toLocaleString("id-ID")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {role === "pengolah" && (
        <div className="bg-white rounded-lg shadow p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Status Pengajuan Kebutuhan ATK</h3>
          <table className="w-full text-xs">
            <thead><tr className="bg-gray-50 text-gray-500">
              {["ID","Barang","Jumlah","Status","Catatan Direktur"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
            </tr></thead>
            <tbody>
              {pengajuan.slice(-5).reverse().map(p => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="px-3 py-2.5 font-mono text-gray-400">{p.id}</td>
                  <td className="px-3 py-2.5 font-medium text-gray-700">{p.barang}</td>
                  <td className="px-3 py-2.5 text-gray-600">{p.jumlah} {p.satuan}</td>
                  <td className="px-3 py-2.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${p.status === "Disetujui" ? "bg-green-100 text-green-700" : p.status === "Ditolak" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>{p.status}</span>
                  </td>
                  <td className="px-3 py-2.5 text-gray-500 italic">{p.catatanDirektur || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {role === "direktur" && (
        <div className="grid grid-cols-2 gap-5">
          <div className="bg-white rounded-lg shadow p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Pengajuan Menunggu Persetujuan</h3>
            {pengajuan.filter(p => p.status === "Menunggu").length === 0 ? (
              <p className="text-xs text-gray-400 py-4 text-center">Tidak ada pengajuan menunggu.</p>
            ) : (
              <table className="w-full text-xs">
                <thead><tr className="bg-gray-50 text-gray-500">
                  {["ID","Barang","Pengolah","Jumlah"].map(h => <th key={h} className="text-left px-2 py-2">{h}</th>)}
                </tr></thead>
                <tbody>
                  {pengajuan.filter(p => p.status === "Menunggu").map(p => (
                    <tr key={p.id} className="border-b last:border-0">
                      <td className="px-2 py-2 font-mono text-gray-400 text-[10px]">{p.id}</td>
                      <td className="px-2 py-2 font-medium text-gray-700">{p.barang}</td>
                      <td className="px-2 py-2 text-gray-500">{p.pengolah}</td>
                      <td className="px-2 py-2 text-gray-600">{p.jumlah} {p.satuan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <div className="bg-white rounded-lg shadow p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Biaya ATK Terbesar</h3>
            <table className="w-full text-xs">
              <thead><tr className="bg-gray-50 text-gray-500">
                {["Barang","Divisi","Total"].map(h => <th key={h} className="text-left px-2 py-2">{h}</th>)}
              </tr></thead>
              <tbody>
                {[...biaya].sort((a, b) => b.total - a.total).slice(0, 4).map(b => (
                  <tr key={b.id} className="border-b last:border-0">
                    <td className="px-2 py-2 font-medium text-gray-700">{b.barang}</td>
                    <td className="px-2 py-2 text-gray-500">{b.divisi}</td>
                    <td className="px-2 py-2 text-amber-700 font-medium">Rp {b.total.toLocaleString("id-ID")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
