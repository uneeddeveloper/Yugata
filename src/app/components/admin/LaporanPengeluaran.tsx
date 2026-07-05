import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { exportToExcel, exportToPDF } from "../../utils/exportUtils";
import { Download, Printer, ChevronDown, ChevronUp } from "lucide-react";

const BULAN_NAMA = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

const TAHUN = "2026";

export function LaporanPengeluaran() {
  const { biaya, pembelian } = useApp();
  const [selectedBulan, setSelectedBulan] = useState<string | null>(null);
  const [jenis, setJenis] = useState<"semua" | "biaya" | "pembelian">("semua");

  // Hitung rekap per bulan (1–12)
  const rekapPerBulan = BULAN_NAMA.map((nama, idx) => {
    const key = `${TAHUN}-${String(idx + 1).padStart(2, "0")}`;
    const totalBiaya = biaya.filter(b => b.tanggal.startsWith(key)).reduce((s, b) => s + b.total, 0);
    const totalPembelian = pembelian.filter(p => p.tanggal.startsWith(key)).reduce((s, p) => s + p.total, 0);
    const trxBiaya = biaya.filter(b => b.tanggal.startsWith(key)).length;
    const trxPembelian = pembelian.filter(p => p.tanggal.startsWith(key)).length;
    return { nama, key, totalBiaya, totalPembelian, total: totalBiaya + totalPembelian, trxBiaya, trxPembelian };
  });

  const grandBiaya = biaya.reduce((s, b) => s + b.total, 0);
  const grandPembelian = pembelian.reduce((s, p) => s + p.total, 0);
  const grandTotal = grandBiaya + grandPembelian;

  // Detail bulan yang dipilih
  const filteredBiaya = selectedBulan ? biaya.filter(b => b.tanggal.startsWith(selectedBulan)) : [];
  const filteredPembelian = selectedBulan ? pembelian.filter(p => p.tanggal.startsWith(selectedBulan)) : [];
  const selectedNama = selectedBulan ? BULAN_NAMA[parseInt(selectedBulan.split("-")[1]) - 1] : "";

  const handleExportRekapExcel = () => exportToExcel(
    `Rekap_Laporan_ATK_${TAHUN}`, "Rekap Per Bulan",
    ["Bulan", "Total Biaya ATK (Rp)", "Trx Biaya", "Total Pembelian ATK (Rp)", "Trx Pembelian", "Total (Rp)"],
    rekapPerBulan.map(r => [r.nama, r.totalBiaya, r.trxBiaya, r.totalPembelian, r.trxPembelian, r.total])
  );

  const handleExportRekapPDF = () => exportToPDF(
    `Rekap_Laporan_ATK_${TAHUN}`,
    `Rekap Laporan Pengeluaran ATK Tahun ${TAHUN} Yugata Arsitek`,
    ["Bulan", "Total Biaya (Rp)", "Total Pembelian (Rp)", "Total (Rp)"],
    [
      ...rekapPerBulan.map(r => [r.nama, `Rp ${r.totalBiaya.toLocaleString("id-ID")}`, `Rp ${r.totalPembelian.toLocaleString("id-ID")}`, `Rp ${r.total.toLocaleString("id-ID")}`]),
      ["TOTAL", `Rp ${grandBiaya.toLocaleString("id-ID")}`, `Rp ${grandPembelian.toLocaleString("id-ID")}`, `Rp ${grandTotal.toLocaleString("id-ID")}`],
    ]
  );

  const handleExportDetailExcel = () => {
    if (!selectedBulan) return;
    const rows = [
      ...(jenis !== "pembelian" ? filteredBiaya.map(b => ["Biaya", b.id, b.tanggal, b.barang, b.jumlah, b.satuan, b.hargaSatuan, b.total, b.divisi]) : []),
      ...(jenis !== "biaya" ? filteredPembelian.map(p => ["Pembelian", p.id, p.tanggal, p.barang, p.jumlah, p.satuan, p.hargaSatuan, p.total, p.namaSupplier]) : []),
    ];
    exportToExcel(
      `Laporan_ATK_${selectedNama}_${TAHUN}`, selectedNama,
      ["Jenis", "ID", "Tanggal", "Barang", "Jumlah", "Satuan", "Harga Satuan", "Total", "Keterangan"],
      rows
    );
  };

  const handleExportDetailPDF = () => {
    if (!selectedBulan) return;
    const biayaRows = jenis !== "pembelian" ? filteredBiaya.map(b => [b.id, b.tanggal, b.barang, `${b.jumlah} ${b.satuan}`, `Rp ${b.total.toLocaleString("id-ID")}`, b.divisi]) : [];
    const pembelianRows = jenis !== "biaya" ? filteredPembelian.map(p => [p.id, p.tanggal, p.barang, `${p.jumlah} ${p.satuan}`, `Rp ${p.total.toLocaleString("id-ID")}`, p.namaSupplier]) : [];
    exportToPDF(
      `Laporan_ATK_${selectedNama}_${TAHUN}`,
      `Laporan Pengeluaran ATK ${selectedNama} ${TAHUN} Yugata Arsitek`,
      ["ID", "Tanggal", "Barang", "Jumlah", "Total (Rp)", "Ket/Divisi"],
      [...biayaRows, ...pembelianRows]
    );
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Grand total */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-amber-500 text-white rounded-lg p-4">
          <p className="text-xs text-amber-100">Total Biaya ATK {TAHUN}</p>
          <p className="text-xl font-bold mt-1">Rp {grandBiaya.toLocaleString("id-ID")}</p>
          <p className="text-[11px] text-amber-200 mt-0.5">{biaya.length} transaksi</p>
        </div>
        <div className="bg-purple-600 text-white rounded-lg p-4">
          <p className="text-xs text-purple-200">Total Pembelian ATK {TAHUN}</p>
          <p className="text-xl font-bold mt-1">Rp {grandPembelian.toLocaleString("id-ID")}</p>
          <p className="text-[11px] text-purple-300 mt-0.5">{pembelian.length} transaksi</p>
        </div>
        <div className="bg-gray-700 text-white rounded-lg p-4">
          <p className="text-xs text-gray-300">Grand Total {TAHUN}</p>
          <p className="text-xl font-bold mt-1">Rp {grandTotal.toLocaleString("id-ID")}</p>
          <p className="text-[11px] text-gray-400 mt-0.5">{biaya.length + pembelian.length} transaksi</p>
        </div>
      </div>

      {/* Rekap per bulan */}
      <div className="bg-white rounded-lg shadow p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700">Rekap Laporan Per Bulan Tahun {TAHUN}</h3>
          <div className="flex gap-2">
            <button onClick={handleExportRekapExcel} className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs px-2.5 py-1.5 rounded transition-colors">
              <Download size={12} /> Excel
            </button>
            <button onClick={handleExportRekapPDF} className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs px-2.5 py-1.5 rounded transition-colors">
              <Printer size={12} /> PDF
            </button>
          </div>
        </div>

        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-500">
              <th className="text-left px-3 py-2">Bulan</th>
              <th className="text-right px-3 py-2">Total Biaya ATK</th>
              <th className="text-center px-3 py-2">Trx</th>
              <th className="text-right px-3 py-2">Total Pembelian ATK</th>
              <th className="text-center px-3 py-2">Trx</th>
              <th className="text-right px-3 py-2">Total</th>
              <th className="text-center px-3 py-2">Detail</th>
            </tr>
          </thead>
          <tbody>
            {rekapPerBulan.map((r) => {
              const isSelected = selectedBulan === r.key;
              const adaData = r.total > 0;
              return (
                <tr
                  key={r.key}
                  className={`border-b last:border-0 transition-colors ${isSelected ? "bg-purple-50" : adaData ? "hover:bg-gray-50" : ""}`}
                >
                  <td className="px-3 py-2.5 font-medium text-gray-700">{r.nama}</td>
                  <td className="px-3 py-2.5 text-right text-amber-700 font-medium">
                    {r.totalBiaya > 0 ? `Rp ${r.totalBiaya.toLocaleString("id-ID")}` : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-3 py-2.5 text-center text-gray-500">{r.trxBiaya > 0 ? r.trxBiaya : "—"}</td>
                  <td className="px-3 py-2.5 text-right text-purple-700 font-medium">
                    {r.totalPembelian > 0 ? `Rp ${r.totalPembelian.toLocaleString("id-ID")}` : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-3 py-2.5 text-center text-gray-500">{r.trxPembelian > 0 ? r.trxPembelian : "—"}</td>
                  <td className="px-3 py-2.5 text-right font-bold text-gray-800">
                    {r.total > 0 ? `Rp ${r.total.toLocaleString("id-ID")}` : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    {adaData && (
                      <button
                        onClick={() => setSelectedBulan(isSelected ? null : r.key)}
                        className={`flex items-center gap-1 mx-auto text-[10px] px-2 py-1 rounded transition-colors ${isSelected ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-purple-100 hover:text-purple-700"}`}
                      >
                        {isSelected ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                        {isSelected ? "Tutup" : "Lihat"}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-gray-100 font-semibold border-t-2 border-gray-300">
              <td className="px-3 py-2.5 text-gray-700">TOTAL</td>
              <td className="px-3 py-2.5 text-right text-amber-700">Rp {grandBiaya.toLocaleString("id-ID")}</td>
              <td className="px-3 py-2.5 text-center text-gray-600">{biaya.length}</td>
              <td className="px-3 py-2.5 text-right text-purple-700">Rp {grandPembelian.toLocaleString("id-ID")}</td>
              <td className="px-3 py-2.5 text-center text-gray-600">{pembelian.length}</td>
              <td className="px-3 py-2.5 text-right text-gray-800">Rp {grandTotal.toLocaleString("id-ID")}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Detail bulan yang dipilih */}
      {selectedBulan && (
        <div className="bg-white rounded-lg shadow p-5">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="text-sm font-semibold text-gray-700">
              Detail Laporan {selectedNama} {TAHUN}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={jenis}
                onChange={e => setJenis(e.target.value as typeof jenis)}
                className="border border-gray-300 rounded px-2 py-1.5 text-xs outline-none focus:border-purple-500 bg-white"
              >
                <option value="semua">Semua</option>
                <option value="biaya">Biaya ATK</option>
                <option value="pembelian">Pembelian ATK</option>
              </select>
              <button onClick={handleExportDetailExcel} className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs px-2.5 py-1.5 rounded transition-colors">
                <Download size={12} /> Excel
              </button>
              <button onClick={handleExportDetailPDF} className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs px-2.5 py-1.5 rounded transition-colors">
                <Printer size={12} /> PDF
              </button>
            </div>
          </div>

          {/* Biaya */}
          {jenis !== "pembelian" && filteredBiaya.length > 0 && (
            <div className="mb-5">
              <p className="text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1.5 rounded mb-2 inline-block">
                Biaya ATK ({filteredBiaya.length} transaksi)
              </p>
              <table className="w-full text-xs">
                <thead><tr className="bg-gray-50 text-gray-500">
                  {["ID","Tanggal","Barang","Jumlah","Harga Satuan","Total","Divisi","Keterangan"].map(h => (
                    <th key={h} className="text-left px-3 py-2">{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {filteredBiaya.map(b => (
                    <tr key={b.id} className="border-b last:border-0">
                      <td className="px-3 py-2.5 font-mono text-gray-400">{b.id}</td>
                      <td className="px-3 py-2.5 text-gray-600">{b.tanggal}</td>
                      <td className="px-3 py-2.5 font-medium text-gray-700">{b.barang}</td>
                      <td className="px-3 py-2.5 text-gray-600">{b.jumlah} {b.satuan}</td>
                      <td className="px-3 py-2.5 text-gray-600">Rp {b.hargaSatuan.toLocaleString("id-ID")}</td>
                      <td className="px-3 py-2.5 font-medium text-amber-700">Rp {b.total.toLocaleString("id-ID")}</td>
                      <td className="px-3 py-2.5 text-gray-600">{b.divisi}</td>
                      <td className="px-3 py-2.5 text-gray-500">{b.keterangan}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot><tr className="bg-amber-50 font-semibold">
                  <td colSpan={5} className="px-3 py-2 text-right text-gray-600">Subtotal Biaya:</td>
                  <td className="px-3 py-2 text-amber-700">Rp {filteredBiaya.reduce((s, b) => s + b.total, 0).toLocaleString("id-ID")}</td>
                  <td colSpan={2} />
                </tr></tfoot>
              </table>
            </div>
          )}

          {/* Pembelian */}
          {jenis !== "biaya" && filteredPembelian.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-purple-700 bg-purple-50 px-3 py-1.5 rounded mb-2 inline-block">
                Pembelian ATK ({filteredPembelian.length} transaksi)
              </p>
              <table className="w-full text-xs">
                <thead><tr className="bg-gray-50 text-gray-500">
                  {["ID","Tanggal","Supplier","Barang","Jumlah","Harga Satuan","Total","Keterangan"].map(h => (
                    <th key={h} className="text-left px-3 py-2">{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {filteredPembelian.map(p => (
                    <tr key={p.id} className="border-b last:border-0">
                      <td className="px-3 py-2.5 font-mono text-gray-400">{p.id}</td>
                      <td className="px-3 py-2.5 text-gray-600">{p.tanggal}</td>
                      <td className="px-3 py-2.5 text-gray-600">{p.namaSupplier}</td>
                      <td className="px-3 py-2.5 font-medium text-gray-700">{p.barang}</td>
                      <td className="px-3 py-2.5 text-gray-600">{p.jumlah} {p.satuan}</td>
                      <td className="px-3 py-2.5 text-gray-600">Rp {p.hargaSatuan.toLocaleString("id-ID")}</td>
                      <td className="px-3 py-2.5 font-medium text-purple-700">Rp {p.total.toLocaleString("id-ID")}</td>
                      <td className="px-3 py-2.5 text-gray-500">{p.keterangan}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot><tr className="bg-purple-50 font-semibold">
                  <td colSpan={6} className="px-3 py-2 text-right text-gray-600">Subtotal Pembelian:</td>
                  <td className="px-3 py-2 text-purple-700">Rp {filteredPembelian.reduce((s, p) => s + p.total, 0).toLocaleString("id-ID")}</td>
                  <td />
                </tr></tfoot>
              </table>
            </div>
          )}

          {filteredBiaya.length === 0 && filteredPembelian.length === 0 && (
            <p className="text-xs text-gray-400 text-center py-6">Tidak ada transaksi pada bulan ini.</p>
          )}

          {/* Total bulan */}
          {(filteredBiaya.length > 0 || filteredPembelian.length > 0) && jenis === "semua" && (
            <div className="mt-4 bg-gray-800 text-white rounded-lg px-4 py-3 flex items-center justify-between">
              <p className="text-xs text-gray-300">Total Keseluruhan {selectedNama} {TAHUN}</p>
              <p className="text-base font-bold">
                Rp {(filteredBiaya.reduce((s, b) => s + b.total, 0) + filteredPembelian.reduce((s, p) => s + p.total, 0)).toLocaleString("id-ID")}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
