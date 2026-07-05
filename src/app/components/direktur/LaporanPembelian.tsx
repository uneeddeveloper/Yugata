import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { exportToExcel, exportToPDF } from "../../utils/exportUtils";
import { Download, Printer } from "lucide-react";

export function LaporanPembelian() {
  const { pembelian } = useApp();
  const [bulan, setBulan] = useState("");

  const filtered = pembelian.filter(p => !bulan || p.tanggal.startsWith(bulan));
  const total = filtered.reduce((s, p) => s + p.total, 0);

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-lg shadow p-4 flex items-center gap-4 flex-wrap">
        <div>
          <label className="text-xs text-gray-500 mb-1 block font-medium">Filter Bulan</label>
          <input type="month" value={bulan} onChange={e => setBulan(e.target.value)}
            className="border border-gray-300 rounded px-3 py-1.5 text-xs outline-none focus:border-purple-500" />
        </div>
        <div className="ml-auto flex gap-2">
          <button onClick={() => exportToExcel("Laporan_Pembelian_ATK","Pembelian ATK",
            ["ID","Tanggal","Supplier","Barang","Jumlah","Satuan","Harga Satuan","Total"],
            filtered.map(p => [p.id, p.tanggal, p.namaSupplier, p.barang, p.jumlah, p.satuan, p.hargaSatuan, p.total])
          )} className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs px-2.5 py-1.5 rounded"><Download size={12} /> Excel</button>
          <button onClick={() => exportToPDF("Laporan_Pembelian_ATK","Laporan Pembelian ATK Yugata Arsitek",
            ["ID","Tanggal","Supplier","Barang","Jumlah","Total (Rp)"],
            filtered.map(p => [p.id, p.tanggal, p.namaSupplier, p.barang, `${p.jumlah} ${p.satuan}`, `Rp ${p.total.toLocaleString("id-ID")}`])
          )} className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs px-2.5 py-1.5 rounded"><Printer size={12} /> PDF</button>
        </div>
      </div>

      <div className="bg-purple-700 text-white rounded-lg p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-purple-200">Total Pembelian ATK</p>
          <p className="text-2xl font-bold mt-0.5">Rp {total.toLocaleString("id-ID")}</p>
        </div>
        <p className="text-purple-300 text-sm">{filtered.length} transaksi</p>
      </div>

      <div className="bg-white rounded-lg shadow p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Detail Transaksi Pembelian ATK</h3>
        <table className="w-full text-xs">
          <thead><tr className="bg-gray-50 text-gray-500">
            {["No","ID","Tanggal","Supplier","Barang","Jumlah","Harga Satuan","Total","Keterangan"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="px-3 py-2.5 text-gray-400">{i + 1}</td>
                <td className="px-3 py-2.5 text-gray-500 font-mono">{p.id}</td>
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
            <td colSpan={7} className="px-3 py-2 text-gray-600 text-right text-xs">Total:</td>
            <td className="px-3 py-2 text-purple-700 text-xs">Rp {total.toLocaleString("id-ID")}</td>
            <td />
          </tr></tfoot>
        </table>
      </div>
    </div>
  );
}
