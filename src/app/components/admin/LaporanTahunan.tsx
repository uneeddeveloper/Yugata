import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { exportToExcel, exportToPDF } from "../../utils/exportUtils";
import { Download, Printer } from "lucide-react";

const BULAN_NAMA = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const TAHUN_LIST = ["2026"];

export function LaporanTahunanAdmin() {
  const { biaya, pembelian } = useApp();
  const [tahun, setTahun] = useState("2026");

  const rekap = BULAN_NAMA.map((nama, idx) => {
    const key = `${tahun}-${String(idx + 1).padStart(2, "0")}`;
    const totalBiaya    = biaya.filter(b => b.tanggal.startsWith(key)).reduce((s, b) => s + b.total, 0);
    const totalPembelian = pembelian.filter(p => p.tanggal.startsWith(key)).reduce((s, p) => s + p.total, 0);
    const trxBiaya      = biaya.filter(b => b.tanggal.startsWith(key)).length;
    const trxPembelian  = pembelian.filter(p => p.tanggal.startsWith(key)).length;
    return { nama, key, totalBiaya, totalPembelian, total: totalBiaya + totalPembelian, trxBiaya, trxPembelian };
  });

  const grandBiaya     = rekap.reduce((s, r) => s + r.totalBiaya, 0);
  const grandPembelian = rekap.reduce((s, r) => s + r.totalPembelian, 0);
  const grandTotal     = grandBiaya + grandPembelian;
  const bulanAktif     = rekap.filter(r => r.total > 0).length;

  const excelRows = [
    ...rekap.map(r => [r.nama, r.trxBiaya, r.totalBiaya, r.trxPembelian, r.totalPembelian, r.total]),
    ["TOTAL", rekap.reduce((s,r)=>s+r.trxBiaya,0), grandBiaya, rekap.reduce((s,r)=>s+r.trxPembelian,0), grandPembelian, grandTotal],
  ];

  const pdfRows = [
    ...rekap.map(r => [r.nama, r.trxBiaya, `Rp ${r.totalBiaya.toLocaleString("id-ID")}`, r.trxPembelian, `Rp ${r.totalPembelian.toLocaleString("id-ID")}`, `Rp ${r.total.toLocaleString("id-ID")}`]),
    ["TOTAL", String(rekap.reduce((s,r)=>s+r.trxBiaya,0)), `Rp ${grandBiaya.toLocaleString("id-ID")}`, String(rekap.reduce((s,r)=>s+r.trxPembelian,0)), `Rp ${grandPembelian.toLocaleString("id-ID")}`, `Rp ${grandTotal.toLocaleString("id-ID")}`],
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Header filter */}
      <div className="bg-white rounded-lg shadow p-4 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-gray-600">Tahun</label>
          <select value={tahun} onChange={e => setTahun(e.target.value)}
            className="border border-gray-300 rounded px-3 py-1.5 text-xs outline-none focus:border-purple-500 bg-white">
            {TAHUN_LIST.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="flex gap-2">
          <button onClick={() => exportToExcel(`Laporan_Tahunan_Admin_${tahun}`, `Laporan ${tahun}`,
            ["Bulan","Trx Biaya","Total Biaya (Rp)","Trx Pembelian","Total Pembelian (Rp)","Grand Total (Rp)"],
            excelRows
          )} className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1.5 rounded">
            <Download size={12} /> Excel
          </button>
          <button onClick={() => exportToPDF(`Laporan_Tahunan_Admin_${tahun}`,
            `Laporan Tahunan ATK Admin Tahun ${tahun} Yugata Arsitek`,
            ["Bulan","Trx Biaya","Total Biaya","Trx Pembelian","Total Pembelian","Grand Total"],
            pdfRows
          )} className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded">
            <Printer size={12} /> PDF
          </button>
        </div>
      </div>

      {/* Kartu ringkasan */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Biaya ATK", value: `Rp ${grandBiaya.toLocaleString("id-ID")}`, sub: `${rekap.reduce((s,r)=>s+r.trxBiaya,0)} transaksi`, color: "bg-amber-500" },
          { label: "Total Pembelian ATK", value: `Rp ${grandPembelian.toLocaleString("id-ID")}`, sub: `${rekap.reduce((s,r)=>s+r.trxPembelian,0)} transaksi`, color: "bg-purple-600" },
          { label: "Grand Total", value: `Rp ${grandTotal.toLocaleString("id-ID")}`, sub: "biaya + pembelian", color: "bg-gray-700" },
          { label: "Bulan Aktif", value: `${bulanAktif} / 12`, sub: `Tahun ${tahun}`, color: "bg-blue-500" },
        ].map(s => (
          <div key={s.label} className={`${s.color} text-white rounded-lg p-4`}>
            <p className="text-lg font-bold leading-tight">{s.value}</p>
            <p className="text-xs mt-1 text-white/90">{s.label}</p>
            <p className="text-[10px] text-white/70 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Tabel rekap 12 bulan */}
      <div className="bg-white rounded-lg shadow p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Rekap Laporan Tahunan ATK {tahun}</h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-purple-700 text-white">
              <th className="text-left px-3 py-2.5 rounded-tl-lg">Bulan</th>
              <th className="text-center px-3 py-2.5">Trx Biaya</th>
              <th className="text-right px-3 py-2.5">Total Biaya ATK</th>
              <th className="text-center px-3 py-2.5">Trx Pembelian</th>
              <th className="text-right px-3 py-2.5">Total Pembelian ATK</th>
              <th className="text-right px-3 py-2.5 rounded-tr-lg">Grand Total</th>
            </tr>
          </thead>
          <tbody>
            {rekap.map((r, i) => (
              <tr key={r.key} className={`border-b last:border-0 ${i % 2 === 0 ? "bg-gray-50/50" : ""} ${r.total === 0 ? "opacity-40" : ""}`}>
                <td className="px-3 py-2.5 font-medium text-gray-700">{r.nama}</td>
                <td className="px-3 py-2.5 text-center text-gray-500">{r.trxBiaya > 0 ? r.trxBiaya : "—"}</td>
                <td className="px-3 py-2.5 text-right text-amber-700 font-medium">
                  {r.totalBiaya > 0 ? `Rp ${r.totalBiaya.toLocaleString("id-ID")}` : "—"}
                </td>
                <td className="px-3 py-2.5 text-center text-gray-500">{r.trxPembelian > 0 ? r.trxPembelian : "—"}</td>
                <td className="px-3 py-2.5 text-right text-purple-700 font-medium">
                  {r.totalPembelian > 0 ? `Rp ${r.totalPembelian.toLocaleString("id-ID")}` : "—"}
                </td>
                <td className="px-3 py-2.5 text-right font-bold text-gray-800">
                  {r.total > 0 ? `Rp ${r.total.toLocaleString("id-ID")}` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-purple-700 text-white font-semibold">
              <td className="px-3 py-2.5 rounded-bl-lg">TOTAL TAHUN {tahun}</td>
              <td className="px-3 py-2.5 text-center">{rekap.reduce((s,r)=>s+r.trxBiaya,0)}</td>
              <td className="px-3 py-2.5 text-right">Rp {grandBiaya.toLocaleString("id-ID")}</td>
              <td className="px-3 py-2.5 text-center">{rekap.reduce((s,r)=>s+r.trxPembelian,0)}</td>
              <td className="px-3 py-2.5 text-right">Rp {grandPembelian.toLocaleString("id-ID")}</td>
              <td className="px-3 py-2.5 text-right rounded-br-lg">Rp {grandTotal.toLocaleString("id-ID")}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Bar chart sederhana */}
      <div className="bg-white rounded-lg shadow p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Grafik Pengeluaran Bulanan {tahun}</h3>
        <div className="flex items-end gap-2 h-32">
          {rekap.map(r => {
            const pct = grandTotal > 0 ? (r.total / Math.max(...rekap.map(x => x.total), 1)) * 100 : 0;
            return (
              <div key={r.key} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] text-gray-500">{r.total > 0 ? `${(r.total/1000).toFixed(0)}k` : ""}</span>
                <div className="w-full bg-purple-200 rounded-t" style={{ height: `${Math.max(pct, r.total > 0 ? 4 : 0)}%`, minHeight: r.total > 0 ? "4px" : "0" }} />
                <span className="text-[8px] text-gray-400 text-center leading-tight">{r.nama.slice(0,3)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
