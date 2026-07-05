import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageTable } from "../shared/PageTable";

export function DataStok() {
  const { stok } = useApp();
  const [search, setSearch] = useState("");

  const filtered = stok.filter(s =>
    s.namaATK.toLowerCase().includes(search.toLowerCase()) ||
    s.idATK.toLowerCase().includes(search.toLowerCase())
  );

  const excelRows = filtered.map(s => [s.id, s.idATK, s.namaATK, s.satuan, s.stokMasuk, s.stokKeluar, s.stokAkhir, s.tanggalUpdate]);

  return (
    <div className="flex flex-col gap-4">
      {/* Ringkasan */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-500 text-white rounded-lg p-4">
          <p className="text-2xl font-bold">{stok.reduce((s, i) => s + i.stokMasuk, 0)}</p>
          <p className="text-sm mt-1 text-white/90">Total Stok Masuk</p>
        </div>
        <div className="bg-red-500 text-white rounded-lg p-4">
          <p className="text-2xl font-bold">{stok.reduce((s, i) => s + i.stokKeluar, 0)}</p>
          <p className="text-sm mt-1 text-white/90">Total Stok Keluar</p>
        </div>
        <div className="bg-green-500 text-white rounded-lg p-4">
          <p className="text-2xl font-bold">{stok.reduce((s, i) => s + i.stokAkhir, 0)}</p>
          <p className="text-sm mt-1 text-white/90">Total Stok Tersedia</p>
        </div>
      </div>

      <PageTable
        title="Data Stok ATK"
        search={search} onSearch={setSearch}
        excelFilename="Data_Stok_ATK"
        excelHeaders={["ID","ID ATK","Nama ATK","Satuan","Stok Masuk","Stok Keluar","Stok Akhir","Tgl Update"]}
        excelRows={excelRows}
        pdfTitle="Data Stok ATK Yugata Arsitek"
      >
        <table className="w-full text-xs">
          <thead><tr className="bg-gray-50 text-gray-500">
            {["No","ID ATK","Nama ATK","Satuan","Stok Masuk","Stok Keluar","Stok Akhir","Tgl Update","Status"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.map((s, i) => {
              const rendah = s.stokAkhir < 10;
              return (
                <tr key={s.id} className="border-b last:border-0">
                  <td className="px-3 py-2.5 text-gray-400">{i + 1}</td>
                  <td className="px-3 py-2.5 text-gray-500 font-mono">{s.idATK}</td>
                  <td className="px-3 py-2.5 font-medium text-gray-700">{s.namaATK}</td>
                  <td className="px-3 py-2.5 text-gray-600">{s.satuan}</td>
                  <td className="px-3 py-2.5 text-blue-600 font-medium">{s.stokMasuk}</td>
                  <td className="px-3 py-2.5 text-red-600 font-medium">{s.stokKeluar}</td>
                  <td className="px-3 py-2.5 font-bold text-gray-800">{s.stokAkhir}</td>
                  <td className="px-3 py-2.5 text-gray-500">{s.tanggalUpdate}</td>
                  <td className="px-3 py-2.5">
                    {rendah
                      ? <span className="flex items-center gap-1 text-red-600 text-[10px] font-medium"><AlertTriangle size={11} /> Rendah</span>
                      : <span className="text-green-600 text-[10px] font-medium">Aman</span>
                    }
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </PageTable>
    </div>
  );
}
