import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Search } from "lucide-react";

type JenisLaporan = "semua" | "pembelian" | "biaya" | "pengajuan";

export function CariLaporan() {
  const { biaya, pembelian, pengajuan } = useApp();
  const [keyword, setKeyword] = useState("");
  const [bulan, setBulan] = useState("");
  const [jenis, setJenis] = useState<JenisLaporan>("semua");

  const cari = (teks: string) => keyword === "" || teks.toLowerCase().includes(keyword.toLowerCase());
  const cariTgl = (tgl: string) => !bulan || tgl.startsWith(bulan);

  const hasilBiaya = (jenis === "semua" || jenis === "biaya")
    ? biaya.filter(b => cariTgl(b.tanggal) && (cari(b.barang) || cari(b.divisi) || cari(b.id)))
    : [];
  const hasilPembelian = (jenis === "semua" || jenis === "pembelian")
    ? pembelian.filter(p => cariTgl(p.tanggal) && (cari(p.barang) || cari(p.namaSupplier) || cari(p.id)))
    : [];
  const hasilPengajuan = (jenis === "semua" || jenis === "pengajuan")
    ? pengajuan.filter(p => cariTgl(p.tanggal) && (cari(p.barang) || cari(p.pengolah) || cari(p.id)))
    : [];

  const totalHasil = hasilBiaya.length + hasilPembelian.length + hasilPengajuan.length;

  return (
    <div className="flex flex-col gap-5">
      {/* Form Pencarian */}
      <div className="bg-white rounded-lg shadow p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Pencarian Data Laporan</h3>
        <div className="flex items-end gap-4 flex-wrap">
          <div className="flex-1 min-w-48">
            <label className="text-xs text-gray-500 mb-1.5 block font-medium">Kata Kunci</label>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" value={keyword} onChange={e => setKeyword(e.target.value)}
                placeholder="Nama barang, supplier, divisi, ID..."
                className="w-full border border-gray-300 rounded pl-8 pr-3 py-2 text-xs outline-none focus:border-purple-500" />
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block font-medium">Periode</label>
            <input type="month" value={bulan} onChange={e => setBulan(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-xs outline-none focus:border-purple-500" />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block font-medium">Jenis Laporan</label>
            <select value={jenis} onChange={e => setJenis(e.target.value as JenisLaporan)}
              className="border border-gray-300 rounded px-3 py-2 text-xs outline-none focus:border-purple-500 bg-white">
              <option value="semua">Semua</option>
              <option value="pembelian">Pembelian ATK</option>
              <option value="biaya">Biaya ATK</option>
              <option value="pengajuan">Pengajuan Kebutuhan</option>
            </select>
          </div>
        </div>
        {(keyword || bulan) && (
          <p className="text-xs text-gray-500 mt-3">Ditemukan <strong>{totalHasil}</strong> hasil pencarian.</p>
        )}
      </div>

      {/* Hasil Biaya */}
      {hasilBiaya.length > 0 && (
        <div className="bg-white rounded-lg shadow p-5">
          <h4 className="text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1.5 rounded mb-3 inline-block">Biaya ATK ({hasilBiaya.length})</h4>
          <table className="w-full text-xs">
            <thead><tr className="bg-gray-50 text-gray-500">
              {["ID","Tanggal","Barang","Jumlah","Total","Divisi"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
            </tr></thead>
            <tbody>
              {hasilBiaya.map(b => (
                <tr key={b.id} className="border-b last:border-0">
                  <td className="px-3 py-2 font-mono text-gray-500">{b.id}</td>
                  <td className="px-3 py-2 text-gray-600">{b.tanggal}</td>
                  <td className="px-3 py-2 font-medium text-gray-700">{b.barang}</td>
                  <td className="px-3 py-2 text-gray-600">{b.jumlah} {b.satuan}</td>
                  <td className="px-3 py-2 text-amber-700 font-medium">Rp {b.total.toLocaleString("id-ID")}</td>
                  <td className="px-3 py-2 text-gray-600">{b.divisi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Hasil Pembelian */}
      {hasilPembelian.length > 0 && (
        <div className="bg-white rounded-lg shadow p-5">
          <h4 className="text-xs font-semibold text-purple-700 bg-purple-50 px-3 py-1.5 rounded mb-3 inline-block">Pembelian ATK ({hasilPembelian.length})</h4>
          <table className="w-full text-xs">
            <thead><tr className="bg-gray-50 text-gray-500">
              {["ID","Tanggal","Supplier","Barang","Jumlah","Total"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
            </tr></thead>
            <tbody>
              {hasilPembelian.map(p => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="px-3 py-2 font-mono text-gray-500">{p.id}</td>
                  <td className="px-3 py-2 text-gray-600">{p.tanggal}</td>
                  <td className="px-3 py-2 text-gray-600">{p.namaSupplier}</td>
                  <td className="px-3 py-2 font-medium text-gray-700">{p.barang}</td>
                  <td className="px-3 py-2 text-gray-600">{p.jumlah} {p.satuan}</td>
                  <td className="px-3 py-2 text-purple-700 font-medium">Rp {p.total.toLocaleString("id-ID")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Hasil Pengajuan */}
      {hasilPengajuan.length > 0 && (
        <div className="bg-white rounded-lg shadow p-5">
          <h4 className="text-xs font-semibold text-blue-700 bg-blue-50 px-3 py-1.5 rounded mb-3 inline-block">Pengajuan Kebutuhan ({hasilPengajuan.length})</h4>
          <table className="w-full text-xs">
            <thead><tr className="bg-gray-50 text-gray-500">
              {["ID","Tanggal","Pengolah","Barang","Jumlah","Status"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
            </tr></thead>
            <tbody>
              {hasilPengajuan.map(p => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="px-3 py-2 font-mono text-gray-500">{p.id}</td>
                  <td className="px-3 py-2 text-gray-600">{p.tanggal}</td>
                  <td className="px-3 py-2 text-gray-600">{p.pengolah}</td>
                  <td className="px-3 py-2 font-medium text-gray-700">{p.barang}</td>
                  <td className="px-3 py-2 text-gray-600">{p.jumlah} {p.satuan}</td>
                  <td className="px-3 py-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${p.status === "Disetujui" ? "bg-green-100 text-green-700" : p.status === "Ditolak" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>{p.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {(keyword || bulan) && totalHasil === 0 && (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-sm text-gray-400">Tidak ada data yang sesuai dengan kriteria pencarian.</p>
        </div>
      )}
    </div>
  );
}
