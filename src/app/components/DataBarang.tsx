import { useState } from "react";
import { Search, Plus, Pencil, Trash2, X, Download } from "lucide-react";
import { exportToExcel, exportToPDF } from "../utils/exportUtils";

interface Barang {
  id: string;
  nama: string;
  kategori: string;
  satuan: string;
  stok: number;
  harga: number;
}

const initialData: Barang[] = [
  { id: "ATK-001", nama: "Kertas A4 80gr", kategori: "Kertas", satuan: "Rim", stok: 45, harga: 55000 },
  { id: "ATK-002", nama: "Pulpen Pilot BPS-GP", kategori: "Alat Tulis", satuan: "Pcs", stok: 120, harga: 8500 },
  { id: "ATK-003", nama: "Toner HP LaserJet", kategori: "Printer", satuan: "Pcs", stok: 5, harga: 450000 },
  { id: "ATK-004", nama: "Staples No.10", kategori: "Alat Kantor", satuan: "Box", stok: 30, harga: 12000 },
  { id: "ATK-005", nama: "Map Folder Plastik", kategori: "Pengarsipan", satuan: "Pcs", stok: 80, harga: 7500 },
  { id: "ATK-006", nama: "Spidol Whiteboard", kategori: "Alat Tulis", satuan: "Pcs", stok: 25, harga: 15000 },
  { id: "ATK-007", nama: "Penggaris 30cm", kategori: "Alat Tulis", satuan: "Pcs", stok: 15, harga: 6000 },
  { id: "ATK-008", nama: "Gunting Besar", kategori: "Alat Kantor", stok: 10, satuan: "Pcs", harga: 25000 },
];

export function DataBarang() {
  const [data, setData] = useState<Barang[]>(initialData);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Barang | null>(null);
  const [form, setForm] = useState({ nama: "", kategori: "", satuan: "", stok: "", harga: "" });

  const filtered = data.filter((b) =>
    b.nama.toLowerCase().includes(search.toLowerCase()) ||
    b.kategori.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditItem(null);
    setForm({ nama: "", kategori: "", satuan: "", stok: "", harga: "" });
    setShowModal(true);
  };

  const openEdit = (b: Barang) => {
    setEditItem(b);
    setForm({ nama: b.nama, kategori: b.kategori, satuan: b.satuan, stok: String(b.stok), harga: String(b.harga) });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.nama) return;
    if (editItem) {
      setData(data.map((b) => b.id === editItem.id ? { ...b, ...form, stok: +form.stok, harga: +form.harga } : b));
    } else {
      const newId = `ATK-${String(data.length + 1).padStart(3, "0")}`;
      setData([...data, { id: newId, nama: form.nama, kategori: form.kategori, satuan: form.satuan, stok: +form.stok, harga: +form.harga }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Hapus barang ini?")) setData(data.filter((b) => b.id !== id));
  };

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-700">Data Barang ATK</h3>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari barang..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded pl-7 pr-3 py-1.5 text-xs outline-none focus:border-purple-500 w-48"
            />
          </div>
          <button
            onClick={() => exportToExcel(
              "Data_Barang_ATK",
              "Barang ATK",
              ["ID", "Nama Barang", "Kategori", "Satuan", "Stok", "Harga (Rp)"],
              filtered.map((b) => [b.id, b.nama, b.kategori, b.satuan, b.stok, b.harga])
            )}
            className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1.5 rounded transition-colors"
          >
            <Download size={13} /> Excel
          </button>
          <button
            onClick={() => exportToPDF(
              "Data_Barang_ATK",
              "Data Barang ATK Yugata Arsitek",
              ["ID", "Nama Barang", "Kategori", "Satuan", "Stok", "Harga (Rp)"],
              filtered.map((b) => [b.id, b.nama, b.kategori, b.satuan, b.stok, `Rp ${b.harga.toLocaleString("id-ID")}`])
            )}
            className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded transition-colors"
          >
            <Download size={13} /> PDF
          </button>
          <button
            onClick={openAdd}
            className="flex items-center gap-1.5 bg-purple-700 hover:bg-purple-800 text-white text-xs px-3 py-1.5 rounded transition-colors"
          >
            <Plus size={13} /> Tambah
          </button>
        </div>
      </div>

      <table className="w-full text-xs">
        <thead>
          <tr className="bg-gray-50 text-gray-500">
            <th className="text-left px-3 py-2">ID</th>
            <th className="text-left px-3 py-2">Nama Barang</th>
            <th className="text-left px-3 py-2">Kategori</th>
            <th className="text-left px-3 py-2">Satuan</th>
            <th className="text-left px-3 py-2">Stok</th>
            <th className="text-left px-3 py-2">Harga</th>
            <th className="text-left px-3 py-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((b) => (
            <tr key={b.id} className="border-b last:border-0">
              <td className="px-3 py-2 text-gray-500">{b.id}</td>
              <td className="px-3 py-2 font-medium text-gray-700">{b.nama}</td>
              <td className="px-3 py-2 text-gray-600">{b.kategori}</td>
              <td className="px-3 py-2 text-gray-600">{b.satuan}</td>
              <td className="px-3 py-2">
                <span className={`font-medium ${b.stok < 10 ? "text-red-600" : "text-gray-700"}`}>{b.stok}</span>
              </td>
              <td className="px-3 py-2 text-gray-600">Rp {b.harga.toLocaleString("id-ID")}</td>
              <td className="px-3 py-2 flex gap-1.5">
                <button onClick={() => openEdit(b)} className="p-1 bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100">
                  <Pencil size={12} />
                </button>
                <button onClick={() => handleDelete(b.id)} className="p-1 bg-red-50 text-red-500 rounded hover:bg-red-100">
                  <Trash2 size={12} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-80 p-5">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-gray-700">{editItem ? "Edit Barang" : "Tambah Barang"}</h4>
              <button onClick={() => setShowModal(false)}><X size={16} className="text-gray-400" /></button>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { label: "Nama Barang", key: "nama" },
                { label: "Kategori", key: "kategori" },
                { label: "Satuan", key: "satuan" },
                { label: "Stok", key: "stok" },
                { label: "Harga (Rp)", key: "harga" },
              ].map((f) => (
                <div key={f.key}>
                  <label className="text-xs text-gray-500 mb-1 block">{f.label}</label>
                  <input
                    type={f.key === "stok" || f.key === "harga" ? "number" : "text"}
                    value={form[f.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    className="w-full border border-gray-300 rounded px-3 py-1.5 text-xs outline-none focus:border-purple-500"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setShowModal(false)} className="flex-1 border border-gray-300 text-gray-600 text-xs py-1.5 rounded hover:bg-gray-50">
                Batal
              </button>
              <button onClick={handleSave} className="flex-1 bg-purple-700 text-white text-xs py-1.5 rounded hover:bg-purple-800">
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
