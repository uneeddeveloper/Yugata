import { useState } from "react";
import { Plus, X, Download } from "lucide-react";
import { exportToExcel, exportToPDF } from "../utils/exportUtils";

interface Pengeluaran {
  id: string;
  tanggal: string;
  barang: string;
  jumlah: number;
  satuan: string;
  harga: number;
  total: number;
  penerima: string;
  divisi: string;
}

const initialData: Pengeluaran[] = [
  { id: "PKL-001", tanggal: "2026-06-01", barang: "Kertas A4 80gr", jumlah: 5, satuan: "Rim", harga: 55000, total: 275000, penerima: "Budi Santoso", divisi: "HRD" },
  { id: "PKL-002", tanggal: "2026-06-03", barang: "Pulpen Pilot", jumlah: 20, satuan: "Pcs", harga: 8500, total: 170000, penerima: "Sari Dewi", divisi: "IT" },
  { id: "PKL-003", tanggal: "2026-06-05", barang: "Staples No.10", jumlah: 10, satuan: "Box", harga: 12000, total: 120000, penerima: "Ahmad Fauzi", divisi: "Keuangan" },
  { id: "PKL-004", tanggal: "2026-06-08", barang: "Spidol Whiteboard", jumlah: 5, satuan: "Pcs", harga: 15000, total: 75000, penerima: "Rina Wati", divisi: "Admin" },
];

export function Pengeluaran() {
  const [data, setData] = useState<Pengeluaran[]>(initialData);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ barang: "", jumlah: "", satuan: "", harga: "", penerima: "", divisi: "" });

  const totalKeseluruhan = data.reduce((sum, d) => sum + d.total, 0);

  const handleAdd = () => {
    if (!form.barang) return;
    const newId = `PKL-${String(data.length + 1).padStart(3, "0")}`;
    const jumlah = +form.jumlah;
    const harga = +form.harga;
    setData([...data, {
      id: newId,
      tanggal: new Date().toISOString().split("T")[0],
      barang: form.barang,
      jumlah,
      satuan: form.satuan,
      harga,
      total: jumlah * harga,
      penerima: form.penerima,
      divisi: form.divisi,
    }]);
    setShowModal(false);
    setForm({ barang: "", jumlah: "", satuan: "", harga: "", penerima: "", divisi: "" });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Summary */}
      <div className="bg-purple-700 text-white rounded-lg p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-purple-200">Total Pengeluaran ATK</p>
          <p className="text-2xl font-bold mt-1">Rp {totalKeseluruhan.toLocaleString("id-ID")}</p>
        </div>
        <p className="text-purple-300 text-sm">{data.length} transaksi</p>
      </div>

      <div className="bg-white rounded-lg shadow p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700">Daftar Pengeluaran ATK</h3>
          <button
            onClick={() => exportToExcel(
              "Pengeluaran_ATK",
              "Pengeluaran ATK",
              ["ID", "Tanggal", "Barang", "Jumlah", "Satuan", "Harga Satuan (Rp)", "Total (Rp)", "Penerima", "Divisi"],
              data.map((d) => [d.id, d.tanggal, d.barang, d.jumlah, d.satuan, d.harga, d.total, d.penerima, d.divisi])
            )}
            className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1.5 rounded transition-colors"
          >
            <Download size={13} /> Excel
          </button>
          <button
            onClick={() => exportToPDF(
              "Pengeluaran_ATK",
              "Daftar Pengeluaran ATK Yugata Arsitek",
              ["ID", "Tanggal", "Barang", "Jumlah", "Total (Rp)", "Penerima", "Divisi"],
              [
                ...data.map((d) => [d.id, d.tanggal, d.barang, `${d.jumlah} ${d.satuan}`, `Rp ${d.total.toLocaleString("id-ID")}`, d.penerima, d.divisi]),
                ["", "", "", "TOTAL", `Rp ${data.reduce((s, d) => s + d.total, 0).toLocaleString("id-ID")}`, "", ""],
              ]
            )}
            className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded transition-colors"
          >
            <Download size={13} /> PDF
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 bg-purple-700 hover:bg-purple-800 text-white text-xs px-3 py-1.5 rounded transition-colors"
          >
            <Plus size={13} /> Tambah Pengeluaran
          </button>
        </div>

        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-500">
              <th className="text-left px-3 py-2">ID</th>
              <th className="text-left px-3 py-2">Tanggal</th>
              <th className="text-left px-3 py-2">Barang</th>
              <th className="text-left px-3 py-2">Jumlah</th>
              <th className="text-left px-3 py-2">Harga Satuan</th>
              <th className="text-left px-3 py-2">Total</th>
              <th className="text-left px-3 py-2">Penerima</th>
              <th className="text-left px-3 py-2">Divisi</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.id} className="border-b last:border-0">
                <td className="px-3 py-2 text-gray-500">{d.id}</td>
                <td className="px-3 py-2 text-gray-600">{d.tanggal}</td>
                <td className="px-3 py-2 font-medium text-gray-700">{d.barang}</td>
                <td className="px-3 py-2 text-gray-600">{d.jumlah} {d.satuan}</td>
                <td className="px-3 py-2 text-gray-600">Rp {d.harga.toLocaleString("id-ID")}</td>
                <td className="px-3 py-2 font-medium text-purple-700">Rp {d.total.toLocaleString("id-ID")}</td>
                <td className="px-3 py-2 text-gray-600">{d.penerima}</td>
                <td className="px-3 py-2 text-gray-600">{d.divisi}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-gray-50 font-semibold">
              <td colSpan={5} className="px-3 py-2 text-gray-600 text-right text-xs">Total Keseluruhan:</td>
              <td className="px-3 py-2 text-purple-700 text-xs">Rp {totalKeseluruhan.toLocaleString("id-ID")}</td>
              <td colSpan={2} />
            </tr>
          </tfoot>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-80 p-5">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-gray-700">Tambah Pengeluaran</h4>
              <button onClick={() => setShowModal(false)}><X size={16} className="text-gray-400" /></button>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { label: "Nama Barang", key: "barang" },
                { label: "Jumlah", key: "jumlah" },
                { label: "Satuan", key: "satuan" },
                { label: "Harga Satuan (Rp)", key: "harga" },
                { label: "Penerima", key: "penerima" },
                { label: "Divisi", key: "divisi" },
              ].map((f) => (
                <div key={f.key}>
                  <label className="text-xs text-gray-500 mb-1 block">{f.label}</label>
                  <input
                    type={f.key === "jumlah" || f.key === "harga" ? "number" : "text"}
                    value={form[f.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    className="w-full border border-gray-300 rounded px-3 py-1.5 text-xs outline-none focus:border-purple-500"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setShowModal(false)} className="flex-1 border border-gray-300 text-gray-600 text-xs py-1.5 rounded hover:bg-gray-50">Batal</button>
              <button onClick={handleAdd} className="flex-1 bg-purple-700 text-white text-xs py-1.5 rounded hover:bg-purple-800">Simpan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
