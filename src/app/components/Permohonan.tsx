import { useState } from "react";
import { Plus, X, Check, XCircle } from "lucide-react";

interface Permohonan {
  id: string;
  tanggal: string;
  pemohon: string;
  divisi: string;
  barang: string;
  jumlah: number;
  satuan: string;
  keterangan: string;
  status: "Pending" | "Disetujui" | "Ditolak";
}

const initialData: Permohonan[] = [
  { id: "PRM-001", tanggal: "2026-06-01", pemohon: "Budi Santoso", divisi: "HRD", barang: "Kertas A4", jumlah: 5, satuan: "Rim", keterangan: "Untuk cetak dokumen", status: "Disetujui" },
  { id: "PRM-002", tanggal: "2026-06-03", pemohon: "Sari Dewi", divisi: "IT", barang: "Pulpen Pilot", jumlah: 20, satuan: "Pcs", keterangan: "Stok habis", status: "Disetujui" },
  { id: "PRM-003", tanggal: "2026-06-07", pemohon: "Ahmad Fauzi", divisi: "Keuangan", barang: "Toner Printer", jumlah: 1, satuan: "Pcs", keterangan: "Printer rusak", status: "Pending" },
  { id: "PRM-004", tanggal: "2026-06-09", pemohon: "Rina Wati", divisi: "Admin", barang: "Map Folder", jumlah: 50, satuan: "Pcs", keterangan: "Pengarsipan Q2", status: "Ditolak" },
];

const statusColor: Record<string, string> = {
  Disetujui: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Ditolak: "bg-red-100 text-red-700",
};

export function Permohonan() {
  const [data, setData] = useState<Permohonan[]>(initialData);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ pemohon: "", divisi: "", barang: "", jumlah: "", satuan: "", keterangan: "" });

  const handleAdd = () => {
    if (!form.pemohon || !form.barang) return;
    const newId = `PRM-${String(data.length + 1).padStart(3, "0")}`;
    setData([...data, {
      id: newId,
      tanggal: new Date().toISOString().split("T")[0],
      pemohon: form.pemohon,
      divisi: form.divisi,
      barang: form.barang,
      jumlah: +form.jumlah,
      satuan: form.satuan,
      keterangan: form.keterangan,
      status: "Pending",
    }]);
    setShowModal(false);
    setForm({ pemohon: "", divisi: "", barang: "", jumlah: "", satuan: "", keterangan: "" });
  };

  const updateStatus = (id: string, status: "Disetujui" | "Ditolak") => {
    setData(data.map((d) => d.id === id ? { ...d, status } : d));
  };

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-700">Permohonan ATK</h3>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1.5 bg-purple-700 hover:bg-purple-800 text-white text-xs px-3 py-1.5 rounded transition-colors"
        >
          <Plus size={13} /> Ajukan Permohonan
        </button>
      </div>

      <table className="w-full text-xs">
        <thead>
          <tr className="bg-gray-50 text-gray-500">
            <th className="text-left px-3 py-2">ID</th>
            <th className="text-left px-3 py-2">Tanggal</th>
            <th className="text-left px-3 py-2">Pemohon</th>
            <th className="text-left px-3 py-2">Divisi</th>
            <th className="text-left px-3 py-2">Barang</th>
            <th className="text-left px-3 py-2">Jumlah</th>
            <th className="text-left px-3 py-2">Keterangan</th>
            <th className="text-left px-3 py-2">Status</th>
            <th className="text-left px-3 py-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.id} className="border-b last:border-0">
              <td className="px-3 py-2 text-gray-500">{d.id}</td>
              <td className="px-3 py-2 text-gray-600">{d.tanggal}</td>
              <td className="px-3 py-2 font-medium text-gray-700">{d.pemohon}</td>
              <td className="px-3 py-2 text-gray-600">{d.divisi}</td>
              <td className="px-3 py-2 text-gray-600">{d.barang}</td>
              <td className="px-3 py-2 text-gray-600">{d.jumlah} {d.satuan}</td>
              <td className="px-3 py-2 text-gray-500">{d.keterangan}</td>
              <td className="px-3 py-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${statusColor[d.status]}`}>{d.status}</span>
              </td>
              <td className="px-3 py-2 flex gap-1">
                {d.status === "Pending" && (
                  <>
                    <button onClick={() => updateStatus(d.id, "Disetujui")} className="p-1 bg-green-50 text-green-600 rounded hover:bg-green-100" title="Setujui">
                      <Check size={12} />
                    </button>
                    <button onClick={() => updateStatus(d.id, "Ditolak")} className="p-1 bg-red-50 text-red-500 rounded hover:bg-red-100" title="Tolak">
                      <XCircle size={12} />
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-80 p-5">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-gray-700">Ajukan Permohonan ATK</h4>
              <button onClick={() => setShowModal(false)}><X size={16} className="text-gray-400" /></button>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { label: "Nama Pemohon", key: "pemohon" },
                { label: "Divisi", key: "divisi" },
                { label: "Nama Barang", key: "barang" },
                { label: "Jumlah", key: "jumlah" },
                { label: "Satuan", key: "satuan" },
                { label: "Keterangan", key: "keterangan" },
              ].map((f) => (
                <div key={f.key}>
                  <label className="text-xs text-gray-500 mb-1 block">{f.label}</label>
                  <input
                    type={f.key === "jumlah" ? "number" : "text"}
                    value={form[f.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    className="w-full border border-gray-300 rounded px-3 py-1.5 text-xs outline-none focus:border-purple-500"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setShowModal(false)} className="flex-1 border border-gray-300 text-gray-600 text-xs py-1.5 rounded hover:bg-gray-50">Batal</button>
              <button onClick={handleAdd} className="flex-1 bg-purple-700 text-white text-xs py-1.5 rounded hover:bg-purple-800">Kirim</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
