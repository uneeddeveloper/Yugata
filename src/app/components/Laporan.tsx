import { FileText, Download } from "lucide-react";
import { exportToExcel, exportToPDF } from "../utils/exportUtils";

const laporanData = [
  { periode: "Juni 2026", totalBarang: 8, totalPermohonan: 4, totalPengeluaran: 640000, status: "Aktif" },
  { periode: "Mei 2026", totalBarang: 8, totalPermohonan: 12, totalPengeluaran: 2340000, status: "Selesai" },
  { periode: "April 2026", totalBarang: 7, totalPermohonan: 9, totalPengeluaran: 1875000, status: "Selesai" },
  { periode: "Maret 2026", totalBarang: 7, totalPermohonan: 15, totalPengeluaran: 3120000, status: "Selesai" },
];

const detailJuni = [
  { barang: "Kertas A4 80gr", satuan: "Rim", keluar: 5, harga: 55000, total: 275000 },
  { barang: "Pulpen Pilot", satuan: "Pcs", keluar: 20, harga: 8500, total: 170000 },
  { barang: "Staples No.10", satuan: "Box", keluar: 10, harga: 12000, total: 120000 },
  { barang: "Spidol Whiteboard", satuan: "Pcs", keluar: 5, harga: 15000, total: 75000 },
];

function handleExportRekapExcel() {
  exportToExcel(
    "Rekap_Laporan_ATK",
    "Rekap",
    ["Periode", "Total Jenis Barang", "Total Permohonan", "Total Pengeluaran (Rp)", "Status"],
    laporanData.map((l) => [l.periode, l.totalBarang, l.totalPermohonan, l.totalPengeluaran, l.status])
  );
}

function handleExportDetailExcel() {
  exportToExcel(
    "Laporan_Pengeluaran_ATK_Juni2026",
    "Juni 2026",
    ["Nama Barang", "Satuan", "Jml Keluar", "Harga Satuan (Rp)", "Total (Rp)"],
    detailJuni.map((d) => [d.barang, d.satuan, d.keluar, d.harga, d.total])
  );
}

function handleExportDetailPDF() {
  exportToPDF(
    "Laporan_Pengeluaran_ATK_Juni2026",
    "Laporan Pengeluaran ATK Juni 2026",
    ["Nama Barang", "Satuan", "Jml Keluar", "Harga Satuan (Rp)", "Total (Rp)"],
    [
      ...detailJuni.map((d) => [d.barang, d.satuan, d.keluar, `Rp ${d.harga.toLocaleString("id-ID")}`, `Rp ${d.total.toLocaleString("id-ID")}`]),
      ["", "", "", "TOTAL", `Rp ${detailJuni.reduce((s, d) => s + d.total, 0).toLocaleString("id-ID")}`],
    ]
  );
}

function handleExportRekapPDF() {
  exportToPDF(
    "Rekap_Laporan_ATK",
    "Rekap Laporan ATK Yugata Arsitek",
    ["Periode", "Total Jenis Barang", "Total Permohonan", "Total Pengeluaran (Rp)", "Status"],
    laporanData.map((l) => [l.periode, l.totalBarang, l.totalPermohonan, `Rp ${l.totalPengeluaran.toLocaleString("id-ID")}`, l.status])
  );
}

export function Laporan() {
  return (
    <div className="flex flex-col gap-5">
      {/* Rekap */}
      <div className="bg-white rounded-lg shadow p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700">Rekap Laporan ATK</h3>
          <div className="flex gap-2">
            <button
              onClick={handleExportRekapExcel}
              className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1.5 rounded transition-colors"
            >
              <Download size={13} /> Excel
            </button>
            <button
              onClick={handleExportRekapPDF}
              className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded transition-colors"
            >
              <Download size={13} /> PDF
            </button>
          </div>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-500">
              <th className="text-left px-3 py-2">Periode</th>
              <th className="text-left px-3 py-2">Total Jenis Barang</th>
              <th className="text-left px-3 py-2">Total Permohonan</th>
              <th className="text-left px-3 py-2">Total Pengeluaran</th>
              <th className="text-left px-3 py-2">Status</th>
              <th className="text-left px-3 py-2">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {laporanData.map((l) => (
              <tr key={l.periode} className="border-b last:border-0">
                <td className="px-3 py-2 font-medium text-gray-700">{l.periode}</td>
                <td className="px-3 py-2 text-gray-600">{l.totalBarang}</td>
                <td className="px-3 py-2 text-gray-600">{l.totalPermohonan}</td>
                <td className="px-3 py-2 font-medium text-purple-700">Rp {l.totalPengeluaran.toLocaleString("id-ID")}</td>
                <td className="px-3 py-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${l.status === "Aktif" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}>
                    {l.status}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <button className="flex items-center gap-1 text-purple-600 hover:text-purple-800 text-[10px]">
                    <FileText size={11} /> Detail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail bulan berjalan */}
      <div className="bg-white rounded-lg shadow p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700">Laporan Pengeluaran ATK Juni 2026</h3>
          <div className="flex gap-2">
            <button
              onClick={handleExportDetailExcel}
              className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1.5 rounded transition-colors"
            >
              <Download size={13} /> Excel
            </button>
            <button
              onClick={handleExportDetailPDF}
              className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded transition-colors"
            >
              <Download size={13} /> PDF
            </button>
          </div>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-500">
              <th className="text-left px-3 py-2">Nama Barang</th>
              <th className="text-left px-3 py-2">Satuan</th>
              <th className="text-left px-3 py-2">Jml Keluar</th>
              <th className="text-left px-3 py-2">Harga Satuan</th>
              <th className="text-left px-3 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {detailJuni.map((d) => (
              <tr key={d.barang} className="border-b last:border-0">
                <td className="px-3 py-2 font-medium text-gray-700">{d.barang}</td>
                <td className="px-3 py-2 text-gray-600">{d.satuan}</td>
                <td className="px-3 py-2 text-gray-600">{d.keluar}</td>
                <td className="px-3 py-2 text-gray-600">Rp {d.harga.toLocaleString("id-ID")}</td>
                <td className="px-3 py-2 font-medium text-purple-700">Rp {d.total.toLocaleString("id-ID")}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-purple-50 font-semibold">
              <td colSpan={4} className="px-3 py-2 text-gray-600 text-right text-xs">Total:</td>
              <td className="px-3 py-2 text-purple-700 text-xs">
                Rp {detailJuni.reduce((s, d) => s + d.total, 0).toLocaleString("id-ID")}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
