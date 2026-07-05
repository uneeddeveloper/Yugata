import { useApp } from "../../context/AppContext";
import { TrendingUp, TrendingDown, Package, Users } from "lucide-react";

export function PantauLaporan() {
  const { biaya, pembelian, pengajuan, stok, atk, supplier } = useApp();

  const totalBiaya = biaya.reduce((s, b) => s + b.total, 0);
  const totalPembelian = pembelian.reduce((s, p) => s + p.total, 0);
  const stokRendah = stok.filter(s => s.stokAkhir < 10).length;
  const pengajuanMenunggu = pengajuan.filter(p => p.status === "Menunggu").length;

  const ringkasan = [
    { label: "Total Biaya ATK", value: `Rp ${totalBiaya.toLocaleString("id-ID")}`, sub: `${biaya.length} transaksi`, icon: <TrendingDown size={20} />, color: "bg-amber-500" },
    { label: "Total Pembelian ATK", value: `Rp ${totalPembelian.toLocaleString("id-ID")}`, sub: `${pembelian.length} transaksi`, icon: <TrendingUp size={20} />, color: "bg-purple-600" },
    { label: "Jenis ATK", value: atk.length, sub: `${stokRendah} stok rendah`, icon: <Package size={20} />, color: "bg-blue-500" },
    { label: "Supplier Aktif", value: supplier.length, sub: "terdaftar dalam sistem", icon: <Users size={20} />, color: "bg-green-500" },
  ];

  // Biaya per divisi
  const perDivisi: Record<string, number> = {};
  biaya.forEach(b => { perDivisi[b.divisi] = (perDivisi[b.divisi] || 0) + b.total; });
  const divisiList = Object.entries(perDivisi).sort((a, b) => b[1] - a[1]);

  return (
    <div className="flex flex-col gap-5">
      {/* Ringkasan */}
      <div className="grid grid-cols-4 gap-4">
        {ringkasan.map(r => (
          <div key={r.label} className={`${r.color} text-white rounded-lg p-5 flex items-center justify-between`}>
            <div>
              <p className="text-lg font-bold leading-tight">{r.value}</p>
              <p className="text-sm mt-1 text-white/90">{r.label}</p>
              <p className="text-[10px] text-white/70 mt-0.5">{r.sub}</p>
            </div>
            <div className="opacity-70">{r.icon}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Biaya per Divisi */}
        <div className="bg-white rounded-lg shadow p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Biaya ATK per Divisi</h3>
          {divisiList.map(([divisi, total]) => {
            const pct = Math.round((total / totalBiaya) * 100);
            return (
              <div key={divisi} className="mb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-700">{divisi}</span>
                  <span className="text-xs text-gray-500">Rp {total.toLocaleString("id-ID")} ({pct}%)</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Status Pengajuan */}
        <div className="bg-white rounded-lg shadow p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Status Pengajuan Kebutuhan</h3>
          {[
            { status: "Disetujui", color: "bg-green-500" },
            { status: "Menunggu", color: "bg-yellow-500" },
            { status: "Ditolak", color: "bg-red-500" },
          ].map(({ status, color }) => {
            const count = pengajuan.filter(p => p.status === status).length;
            const pct = pengajuan.length ? Math.round((count / pengajuan.length) * 100) : 0;
            return (
              <div key={status} className="mb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-700">{status}</span>
                  <span className="text-xs text-gray-500">{count} ({pct}%)</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className={`${color} h-2 rounded-full`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
          {pengajuanMenunggu > 0 && (
            <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded p-3">
              <p className="text-xs text-yellow-700 font-medium">{pengajuanMenunggu} pengajuan menunggu persetujuan Anda.</p>
            </div>
          )}
        </div>
      </div>

      {/* Transaksi terbaru */}
      <div className="bg-white rounded-lg shadow p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">5 Biaya ATK Terbesar</h3>
        <table className="w-full text-xs">
          <thead><tr className="bg-gray-50 text-gray-500">
            {["ID","Tanggal","Barang","Jumlah","Total","Divisi"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
          </tr></thead>
          <tbody>
            {[...biaya].sort((a, b) => b.total - a.total).slice(0, 5).map(b => (
              <tr key={b.id} className="border-b last:border-0">
                <td className="px-3 py-2.5 text-gray-500 font-mono">{b.id}</td>
                <td className="px-3 py-2.5 text-gray-600">{b.tanggal}</td>
                <td className="px-3 py-2.5 font-medium text-gray-700">{b.barang}</td>
                <td className="px-3 py-2.5 text-gray-600">{b.jumlah} {b.satuan}</td>
                <td className="px-3 py-2.5 font-medium text-purple-700">Rp {b.total.toLocaleString("id-ID")}</td>
                <td className="px-3 py-2.5 text-gray-600">{b.divisi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
