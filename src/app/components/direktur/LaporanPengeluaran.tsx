import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { exportToExcel, exportToPDF } from "../../utils/exportUtils";
import { Download, Printer, ChevronDown, ChevronUp } from "lucide-react";

const BULAN_NAMA = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

const TAHUN = "2026";

export function LaporanPengeluaranDirektur() {
  const { biaya } = useApp();
  const [selectedBulan, setSelectedBulan] = useState<string | null>(null);

  const rekapPerBulan = BULAN_NAMA.map((nama, idx) => {
    const key = `${TAHUN}-${String(idx + 1).padStart(2, "0")}`;
    const items = biaya.filter(b => b.tanggal.startsWith(key));
    const total = items.reduce((s, b) => s + b.total, 0);
    return { nama, key, total, jumlah: items.length };
  });

  const grandTotal = biaya.reduce((s, b) => s + b.total, 0);
  const selectedNama = selectedBulan ? BULAN_NAMA[parseInt(selectedBulan.split("-")[1]) - 1] : "";
  const filteredBiaya = selectedBulan ? biaya.filter(b => b.tanggal.startsWith(selectedBulan)) : [];

  return (
    <div className="flex flex-col gap-5">
      {/* Grand total */}
      <div className="bg-amber-600 text-white rounded-lg p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-amber-200">Total Pengeluaran Biaya ATK Tahun {TAHUN}</p>
          <p className="text-2xl font-bold mt-0.5">Rp {grandTotal.toLocaleString("id-ID")}</p>
        </div>
        <p className="text-amber-300 text-sm">{biaya.length} transaksi</p>
      </div>

      {/* Rekap per bulan */}
      <div className="bg-white rounded-lg shadow p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700">Rekap Pengeluaran Biaya ATK Per Bulan {TAHUN}</h3>
          <div className="flex gap-2">
            <button
              onClick={() => exportToExcel(`Rekap_Biaya_ATK_${TAHUN}`, "Rekap Per Bulan",
                ["Bulan", "Jumlah Transaksi", "Total Biaya ATK (Rp)"],
                rekapPerBulan.map(r => [r.nama, r.jumlah, r.total])
              )}
              className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs px-2.5 py-1.5 rounded transition-colors"
            ><Download size={12} /> Excel</button>
            <button
              onClick={() => exportToPDF(`Rekap_Biaya_ATK_${TAHUN}`,
                `Rekap Laporan Pengeluaran Biaya ATK Tahun ${TAHUN} Yugata Arsitek`,
                ["Bulan", "Jumlah Transaksi", "Total Biaya ATK (Rp)"],
                [
                  ...rekapPerBulan.map(r => [r.nama, r.jumlah, `Rp ${r.total.toLocaleString("id-ID")}`]),
                  ["TOTAL", biaya.length, `Rp ${grandTotal.toLocaleString("id-ID")}`],
                ]
              )}
              className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs px-2.5 py-1.5 rounded transition-colors"
            ><Printer size={12} /> PDF</button>
          </div>
        </div>

        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-500">
              <th className="text-left px-3 py-2">Bulan</th>
              <th className="text-center px-3 py-2">Jumlah Transaksi</th>
              <th className="text-right px-3 py-2">Total Biaya ATK</th>
              <th className="text-center px-3 py-2">Detail</th>
            </tr>
          </thead>
          <tbody>
            {rekapPerBulan.map((r) => {
              const isSelected = selectedBulan === r.key;
              const adaData = r.total > 0;
              return (
                <tr key={r.key} className={`border-b last:border-0 transition-colors ${isSelected ? "bg-amber-50" : adaData ? "hover:bg-gray-50" : ""}`}>
                  <td className="px-3 py-2.5 font-medium text-gray-700">{r.nama} {TAHUN}</td>
                  <td className="px-3 py-2.5 text-center text-gray-600">{adaData ? r.jumlah : "—"}</td>
                  <td className="px-3 py-2.5 text-right font-medium text-amber-700">
                    {adaData ? `Rp ${r.total.toLocaleString("id-ID")}` : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    {adaData && (
                      <button
                        onClick={() => setSelectedBulan(isSelected ? null : r.key)}
                        className={`flex items-center gap-1 mx-auto text-[10px] px-2 py-1 rounded transition-colors ${isSelected ? "bg-amber-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-amber-100 hover:text-amber-700"}`}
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
              <td className="px-3 py-2.5 text-center text-gray-600">{biaya.length}</td>
              <td className="px-3 py-2.5 text-right text-amber-700">Rp {grandTotal.toLocaleString("id-ID")}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Detail bulan yang dipilih */}
      {selectedBulan && (
        <div className="bg-white rounded-lg shadow p-5">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="text-sm font-semibold text-gray-700">Detail {selectedNama} {TAHUN}</h3>
            <div className="flex gap-2">
              <button
                onClick={() => exportToExcel(`Biaya_ATK_${selectedNama}_${TAHUN}`, selectedNama,
                  ["ID","Tanggal","Barang","Jumlah","Satuan","Harga Satuan","Total","Divisi","Keterangan"],
                  filteredBiaya.map(b => [b.id, b.tanggal, b.barang, b.jumlah, b.satuan, b.hargaSatuan, b.total, b.divisi, b.keterangan])
                )}
                className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs px-2.5 py-1.5 rounded transition-colors"
              ><Download size={12} /> Excel</button>
              <button
                onClick={() => exportToPDF(`Biaya_ATK_${selectedNama}_${TAHUN}`,
                  `Laporan Pengeluaran Biaya ATK ${selectedNama} ${TAHUN} Yugata Arsitek`,
                  ["ID","Tanggal","Barang","Jumlah","Total (Rp)","Divisi"],
                  [
                    ...filteredBiaya.map(b => [b.id, b.tanggal, b.barang, `${b.jumlah} ${b.satuan}`, `Rp ${b.total.toLocaleString("id-ID")}`, b.divisi]),
                    ["","","","TOTAL", `Rp ${filteredBiaya.reduce((s, b) => s + b.total, 0).toLocaleString("id-ID")}`, ""],
                  ]
                )}
                className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs px-2.5 py-1.5 rounded transition-colors"
              ><Printer size={12} /> PDF</button>
            </div>
          </div>

          {filteredBiaya.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-6">Tidak ada transaksi pada bulan ini.</p>
          ) : (
            <>
              <table className="w-full text-xs">
                <thead><tr className="bg-gray-50 text-gray-500">
                  {["No","ID","Tanggal","Barang","Jumlah","Harga Satuan","Total","Divisi","Keterangan"].map(h => (
                    <th key={h} className="text-left px-3 py-2">{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {filteredBiaya.map((b, i) => (
                    <tr key={b.id} className="border-b last:border-0">
                      <td className="px-3 py-2.5 text-gray-400">{i + 1}</td>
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
                  <td colSpan={6} className="px-3 py-2 text-right text-gray-600 text-xs">Total {selectedNama}:</td>
                  <td className="px-3 py-2 text-amber-700 text-xs">Rp {filteredBiaya.reduce((s, b) => s + b.total, 0).toLocaleString("id-ID")}</td>
                  <td colSpan={2} />
                </tr></tfoot>
              </table>
            </>
          )}
        </div>
      )}
    </div>
  );
}
