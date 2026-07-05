import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { exportToExcel, exportToPDF } from "../../utils/exportUtils";
import { Download, Printer } from "lucide-react";

const BULAN_NAMA = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const TAHUN_LIST = ["2026"];

export function LaporanTahunanPengolah() {
  const { pengajuan } = useApp();
  const [tahun, setTahun] = useState("2026");

  const rekap = BULAN_NAMA.map((nama, idx) => {
    const key = `${tahun}-${String(idx + 1).padStart(2, "0")}`;
    const items       = pengajuan.filter(p => p.tanggal.startsWith(key));
    const disetujui   = items.filter(p => p.status === "Disetujui").length;
    const ditolak     = items.filter(p => p.status === "Ditolak").length;
    const menunggu    = items.filter(p => p.status === "Menunggu").length;
    return { nama, key, total: items.length, disetujui, ditolak, menunggu };
  });

  const grandTotal    = rekap.reduce((s, r) => s + r.total, 0);
  const grandDisetujui = rekap.reduce((s, r) => s + r.disetujui, 0);
  const grandDitolak  = rekap.reduce((s, r) => s + r.ditolak, 0);
  const grandMenunggu = rekap.reduce((s, r) => s + r.menunggu, 0);
  const bulanAktif    = rekap.filter(r => r.total > 0).length;

  const excelRows = [
    ...rekap.map(r => [r.nama, r.total, r.disetujui, r.ditolak, r.menunggu]),
    ["TOTAL", grandTotal, grandDisetujui, grandDitolak, grandMenunggu],
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Filter & Export */}
      <div className="bg-white rounded-lg shadow p-4 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-gray-600">Tahun</label>
          <select value={tahun} onChange={e => setTahun(e.target.value)}
            className="border border-gray-300 rounded px-3 py-1.5 text-xs outline-none focus:border-blue-500 bg-white">
            {TAHUN_LIST.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="flex gap-2">
          <button onClick={() => exportToExcel(`Laporan_Tahunan_Kebutuhan_${tahun}`, `Kebutuhan ${tahun}`,
            ["Bulan","Total Pengajuan","Disetujui","Ditolak","Menunggu"],
            excelRows
          )} className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1.5 rounded">
            <Download size={12} /> Excel
          </button>
          <button onClick={() => exportToPDF(`Laporan_Tahunan_Kebutuhan_${tahun}`,
            `Laporan Tahunan Kebutuhan ATK Tahun ${tahun} Yugata Arsitek`,
            ["Bulan","Total","Disetujui","Ditolak","Menunggu"],
            excelRows.map(r => r.map(String))
          )} className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded">
            <Printer size={12} /> PDF
          </button>
        </div>
      </div>

      {/* Kartu ringkasan */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Pengajuan", value: grandTotal, sub: `Tahun ${tahun}`, color: "bg-blue-500" },
          { label: "Disetujui", value: grandDisetujui, sub: `${grandTotal > 0 ? Math.round(grandDisetujui/grandTotal*100) : 0}% dari total`, color: "bg-green-500" },
          { label: "Ditolak", value: grandDitolak, sub: `${grandTotal > 0 ? Math.round(grandDitolak/grandTotal*100) : 0}% dari total`, color: "bg-red-500" },
          { label: "Bulan Aktif", value: `${bulanAktif} / 12`, sub: "bulan ada pengajuan", color: "bg-purple-600" },
        ].map(s => (
          <div key={s.label} className={`${s.color} text-white rounded-lg p-4`}>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-xs mt-1 text-white/90">{s.label}</p>
            <p className="text-[10px] text-white/70 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Tabel rekap 12 bulan */}
      <div className="bg-white rounded-lg shadow p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Rekap Pengajuan Kebutuhan ATK Tahunan {tahun}</h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="text-left px-3 py-2.5 rounded-tl-lg">Bulan</th>
              <th className="text-center px-3 py-2.5">Total Pengajuan</th>
              <th className="text-center px-3 py-2.5">Disetujui</th>
              <th className="text-center px-3 py-2.5">Ditolak</th>
              <th className="text-center px-3 py-2.5 rounded-tr-lg">Menunggu</th>
            </tr>
          </thead>
          <tbody>
            {rekap.map((r, i) => (
              <tr key={r.key} className={`border-b last:border-0 ${i % 2 === 0 ? "bg-gray-50/50" : ""} ${r.total === 0 ? "opacity-40" : ""}`}>
                <td className="px-3 py-2.5 font-medium text-gray-700">{r.nama}</td>
                <td className="px-3 py-2.5 text-center font-bold text-gray-800">{r.total > 0 ? r.total : "—"}</td>
                <td className="px-3 py-2.5 text-center">
                  {r.disetujui > 0 ? <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-[10px] font-medium">{r.disetujui}</span> : "—"}
                </td>
                <td className="px-3 py-2.5 text-center">
                  {r.ditolak > 0 ? <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-[10px] font-medium">{r.ditolak}</span> : "—"}
                </td>
                <td className="px-3 py-2.5 text-center">
                  {r.menunggu > 0 ? <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded text-[10px] font-medium">{r.menunggu}</span> : "—"}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-blue-600 text-white font-semibold">
              <td className="px-3 py-2.5 rounded-bl-lg">TOTAL TAHUN {tahun}</td>
              <td className="px-3 py-2.5 text-center">{grandTotal}</td>
              <td className="px-3 py-2.5 text-center">{grandDisetujui}</td>
              <td className="px-3 py-2.5 text-center">{grandDitolak}</td>
              <td className="px-3 py-2.5 text-center rounded-br-lg">{grandMenunggu}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Grafik batang */}
      <div className="bg-white rounded-lg shadow p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Grafik Pengajuan Kebutuhan per Bulan {tahun}</h3>
        <div className="flex items-end gap-2 h-28">
          {rekap.map(r => {
            const maxVal = Math.max(...rekap.map(x => x.total), 1);
            const pct = (r.total / maxVal) * 100;
            return (
              <div key={r.key} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] text-gray-500">{r.total > 0 ? r.total : ""}</span>
                <div className="w-full bg-blue-400 rounded-t" style={{ height: `${Math.max(pct, r.total > 0 ? 6 : 0)}%`, minHeight: r.total > 0 ? "6px" : "0" }} />
                <span className="text-[8px] text-gray-400">{r.nama.slice(0,3)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
