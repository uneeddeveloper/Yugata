import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Modal, Field, Input } from "../shared/Modal";
import { ClipboardList, Plus } from "lucide-react";

interface KebutuhanItem {
  barang: string;
  jumlah: number;
  satuan: string;
  keterangan: string;
}

export function InputKebutuhan({ namaPengolah }: { namaPengolah: string }) {
  const { setPengajuan, pengajuan } = useApp();
  const [items, setItems] = useState<KebutuhanItem[]>([{ barang: "", jumlah: 1, satuan: "", keterangan: "" }]);
  const [tanggal, setTanggal] = useState(new Date().toISOString().split("T")[0]);
  const [modal, setModal] = useState(false);
  const [success, setSuccess] = useState(false);

  const addRow = () => setItems([...items, { barang: "", jumlah: 1, satuan: "", keterangan: "" }]);
  const removeRow = (i: number) => setItems(items.filter((_, idx) => idx !== i));
  const updateRow = (i: number, k: keyof KebutuhanItem, v: string | number) =>
    setItems(items.map((r, idx) => idx === i ? { ...r, [k]: v } : r));

  const handleSubmit = () => {
    const valid = items.filter(it => it.barang.trim());
    if (!valid.length) return;
    const newAjuan = valid.map((it, idx) => ({
      id: `AJU-${String(pengajuan.length + idx + 1).padStart(3, "0")}`,
      tanggal,
      pengolah: namaPengolah,
      barang: it.barang,
      jumlah: +it.jumlah,
      satuan: it.satuan,
      keterangan: it.keterangan,
      status: "Menunggu" as const,
      catatanDirektur: "",
    }));
    setPengajuan([...pengajuan, ...newAjuan]);
    setItems([{ barang: "", jumlah: 1, satuan: "", keterangan: "" }]);
    setModal(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="flex flex-col gap-4">
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-4 py-3">
          Kebutuhan ATK berhasil diinput dan dikirim untuk persetujuan Direktur.
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <ClipboardList size={18} className="text-purple-700" />
            <h3 className="text-sm font-semibold text-gray-700">Form Input Kebutuhan ATK</h3>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-gray-500">Tanggal:</label>
            <input type="date" value={tanggal} onChange={e => setTanggal(e.target.value)}
              className="border border-gray-300 rounded px-2 py-1 text-xs outline-none focus:border-purple-500" />
          </div>
        </div>

        <div className="mb-3">
          <p className="text-xs text-gray-500 mb-2">Pengolah: <span className="font-medium text-gray-700">{namaPengolah}</span></p>
        </div>

        <table className="w-full text-xs mb-4">
          <thead><tr className="bg-gray-50 text-gray-500">
            <th className="text-left px-3 py-2 w-8">No</th>
            <th className="text-left px-3 py-2">Nama Barang</th>
            <th className="text-left px-3 py-2 w-24">Jumlah</th>
            <th className="text-left px-3 py-2 w-24">Satuan</th>
            <th className="text-left px-3 py-2">Keterangan</th>
            <th className="text-left px-3 py-2 w-10"></th>
          </tr></thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={i} className="border-b last:border-0">
                <td className="px-3 py-2 text-gray-400">{i + 1}</td>
                <td className="px-3 py-2">
                  <input value={it.barang} onChange={e => updateRow(i, "barang", e.target.value)} placeholder="Nama ATK"
                    className="w-full border border-gray-200 rounded px-2 py-1 outline-none focus:border-purple-400" />
                </td>
                <td className="px-3 py-2">
                  <input type="number" value={it.jumlah} onChange={e => updateRow(i, "jumlah", e.target.value)} min={1}
                    className="w-full border border-gray-200 rounded px-2 py-1 outline-none focus:border-purple-400" />
                </td>
                <td className="px-3 py-2">
                  <input value={it.satuan} onChange={e => updateRow(i, "satuan", e.target.value)} placeholder="Pcs/Rim"
                    className="w-full border border-gray-200 rounded px-2 py-1 outline-none focus:border-purple-400" />
                </td>
                <td className="px-3 py-2">
                  <input value={it.keterangan} onChange={e => updateRow(i, "keterangan", e.target.value)} placeholder="Keterangan"
                    className="w-full border border-gray-200 rounded px-2 py-1 outline-none focus:border-purple-400" />
                </td>
                <td className="px-3 py-2">
                  {items.length > 1 && (
                    <button onClick={() => removeRow(i)} className="text-red-400 hover:text-red-600 text-lg leading-none">×</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex items-center justify-between">
          <button onClick={addRow} className="flex items-center gap-1.5 text-purple-700 hover:text-purple-900 text-xs border border-purple-300 rounded px-3 py-1.5">
            <Plus size={12} /> Tambah Baris
          </button>
          <button onClick={() => setModal(true)} className="bg-purple-700 hover:bg-purple-800 text-white text-xs px-4 py-2 rounded transition-colors">
            Kirim Kebutuhan
          </button>
        </div>
      </div>

      {modal && (
        <Modal title="Konfirmasi Pengiriman" onClose={() => setModal(false)} onSave={handleSubmit} saveLabel="Ya, Kirim">
          <p className="text-sm text-gray-600">Anda akan mengirim <strong>{items.filter(it => it.barang).length} item</strong> kebutuhan ATK untuk disetujui oleh Direktur.</p>
          <div className="bg-gray-50 rounded p-3 text-xs text-gray-600">
            {items.filter(it => it.barang).map((it, i) => (
              <p key={i}>• {it.barang} {it.jumlah} {it.satuan}</p>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}
