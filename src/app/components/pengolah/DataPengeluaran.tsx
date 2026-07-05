import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { PageTable } from "../shared/PageTable";

export function DataPengeluaran() {
  const { biaya } = useApp();
  const [search, setSearch] = useState("");

  const filtered = biaya.filter(b =>
    b.barang.toLowerCase().includes(search.toLowerCase()) ||
    b.divisi.toLowerCase().includes(search.toLowerCase())
  );

  const total = filtered.reduce((s, b) => s + b.total, 0);
  const excelRows = filtered.map(b => [b.id, b.tanggal, b.barang, b.jumlah, b.satuan, b.total, b.divisi]);

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-blue-600 text-white rounded-lg p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-blue-200">Total Pengeluaran ATK</p>
          <p className="text-2xl font-bold mt-0.5">Rp {total.toLocaleString("id-ID")}</p>
        </div>
        <p className="text-blue-200 text-sm">{biaya.length} transaksi</p>
      </div>

      <PageTable
        title="Data Pengeluaran ATK"
        search={search} onSearch={setSearch}
        excelFilename="Data_Pengeluaran_ATK"
        excelHeaders={["ID","Tanggal","Barang","Jumlah","Satuan","Total (Rp)","Divisi"]}
        excelRows={excelRows}
        pdfTitle="Data Pengeluaran ATK Yugata Arsitek"
      >
        <table className="w-full text-xs">
          <thead><tr className="bg-gray-50 text-gray-500">
            {["No","ID","Tanggal","Barang","Jumlah","Total","Divisi","Keterangan"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.map((b, i) => (
              <tr key={b.id} className="border-b last:border-0">
                <td className="px-3 py-2.5 text-gray-400">{i + 1}</td>
                <td className="px-3 py-2.5 text-gray-500 font-mono">{b.id}</td>
                <td className="px-3 py-2.5 text-gray-600">{b.tanggal}</td>
                <td className="px-3 py-2.5 font-medium text-gray-700">{b.barang}</td>
                <td className="px-3 py-2.5 text-gray-600">{b.jumlah} {b.satuan}</td>
                <td className="px-3 py-2.5 font-medium text-blue-700">Rp {b.total.toLocaleString("id-ID")}</td>
                <td className="px-3 py-2.5 text-gray-600">{b.divisi}</td>
                <td className="px-3 py-2.5 text-gray-500">{b.keterangan}</td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr className="bg-blue-50 font-semibold">
            <td colSpan={5} className="px-3 py-2 text-gray-600 text-right text-xs">Total:</td>
            <td className="px-3 py-2 text-blue-700 text-xs">Rp {total.toLocaleString("id-ID")}</td>
            <td colSpan={2} />
          </tr></tfoot>
        </table>
      </PageTable>
    </div>
  );
}
