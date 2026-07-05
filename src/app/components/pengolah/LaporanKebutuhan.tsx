import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { exportToExcel, exportToPDF } from "../../utils/exportUtils";
import { Download, Printer } from "lucide-react";

const STATUS_BADGE: Record<string, string> = {
  Menunggu: "bg-yellow-100 text-yellow-700",
  Disetujui: "bg-green-100 text-green-700",
  Ditolak: "bg-red-100 text-red-700",
};

export function LaporanKebutuhan() {
  const { pengajuan } = useApp();
  const [bulan, setBulan] = useState("");

  const filtered = pengajuan.filter(p => !bulan || p.tanggal.startsWith(bulan));

  const stats = {
    total: filtered.length,
    disetujui: filtered.filter(p => p.status === "Disetujui").length,
    menunggu: filtered.filter(p => p.status === "Menunggu").length,
    ditolak: filtered.filter(p => p.status === "Ditolak").length,
  };

  const excelRows = filtered.map(p => [p.id, p.tanggal, p.barang, p.jumlah, p.satuan, p.keterangan, p.status, p.catatanDirektur]);

  return (
    <div className="flex flex-col gap-5">
      {/* Filter */}
      <div className="bg-white rounded-lg shadow p-4 flex items-center gap-4">
        <div>
          <label className="text-xs text-gray-500 mb-1 block font-medium">Filter Bulan</label>
          <input type="month" value={bulan} onChange={e => setBulan(e.target.value)}
            className="border border-gray-300 rounded px-3 py-1.5 text-xs outline-none focus:border-purple-500" />
        </div>
        <div className="flex gap-2 ml-auto">
          <button onClick={() => exportToExcel("Laporan_Kebutuhan_ATK","Kebutuhan ATK",
            ["ID","Tanggal","Barang","Jumlah","Satuan","Keterangan","Status","Catatan"],
            excelRows
          )} className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs px-2.5 py-1.5 rounded"><Download size={12} /> Excel</button>
          <button onClick={() => exportToPDF("Laporan_Kebutuhan_ATK","Laporan Kebutuhan ATK Yugata Arsitek",
            ["ID","Tanggal","Barang","Jumlah","Status"],
            filtered.map(p => [p.id, p.tanggal, p.barang, `${p.jumlah} ${p.satuan}`, p.status])
          )} className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs px-2.5 py-1.5 rounded"><Printer size={12} /> PDF</button>
        </div>
      </div>

      {/* Statistik */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Pengajuan", value: stats.total, color: "bg-blue-500" },
          { label: "Disetujui", value: stats.disetujui, color: "bg-green-500" },
          { label: "Menunggu", value: stats.menunggu, color: "bg-yellow-500" },
          { label: "Ditolak", value: stats.ditolak, color: "bg-red-500" },
        ].map(s => (
          <div key={s.label} className={`${s.color} text-white rounded-lg p-4`}>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-sm mt-1 text-white/90">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Tabel */}
      <div className="bg-white rounded-lg shadow p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Riwayat Kebutuhan ATK</h3>
        <table className="w-full text-xs">
          <thead><tr className="bg-gray-50 text-gray-500">
            {["No","ID","Tanggal","Barang","Jumlah","Keterangan","Status","Catatan Direktur"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="px-3 py-2.5 text-gray-400">{i + 1}</td>
                <td className="px-3 py-2.5 text-gray-500 font-mono">{p.id}</td>
                <td className="px-3 py-2.5 text-gray-600">{p.tanggal}</td>
                <td className="px-3 py-2.5 font-medium text-gray-700">{p.barang}</td>
                <td className="px-3 py-2.5 text-gray-600">{p.jumlah} {p.satuan}</td>
                <td className="px-3 py-2.5 text-gray-500">{p.keterangan}</td>
                <td className="px-3 py-2.5">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${STATUS_BADGE[p.status]}`}>{p.status}</span>
                </td>
                <td className="px-3 py-2.5 text-gray-500 italic">{p.catatanDirektur || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
