import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Check, XCircle } from "lucide-react";
import { Modal, Field, Input } from "../shared/Modal";

const STATUS_BADGE: Record<string, string> = {
  Menunggu: "bg-yellow-100 text-yellow-700",
  Disetujui: "bg-green-100 text-green-700",
  Ditolak: "bg-red-100 text-red-700",
};

export function PersetujuanKebutuhan() {
  const { pengajuan, setPengajuan } = useApp();
  const [modalId, setModalId] = useState<string | null>(null);
  const [aksi, setAksi] = useState<"Disetujui" | "Ditolak">("Disetujui");
  const [catatan, setCatatan] = useState("");

  const pending = pengajuan.filter(p => p.status === "Menunggu");
  const selesai = pengajuan.filter(p => p.status !== "Menunggu");

  const openModal = (id: string, tipe: "Disetujui" | "Ditolak") => {
    setModalId(id);
    setAksi(tipe);
    setCatatan("");
  };

  const handleSave = () => {
    if (!modalId) return;
    setPengajuan(pengajuan.map(p =>
      p.id === modalId ? { ...p, status: aksi, catatanDirektur: catatan } : p
    ));
    setModalId(null);
  };

  const TabelRow = ({ p, showAksi }: { p: typeof pengajuan[0]; showAksi: boolean }) => (
    <tr className="border-b last:border-0">
      <td className="px-3 py-2.5 text-gray-500 font-mono">{p.id}</td>
      <td className="px-3 py-2.5 text-gray-600">{p.tanggal}</td>
      <td className="px-3 py-2.5 text-gray-600">{p.pengolah}</td>
      <td className="px-3 py-2.5 font-medium text-gray-700">{p.barang}</td>
      <td className="px-3 py-2.5 text-gray-600">{p.jumlah} {p.satuan}</td>
      <td className="px-3 py-2.5 text-gray-500">{p.keterangan}</td>
      <td className="px-3 py-2.5">
        <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${STATUS_BADGE[p.status]}`}>{p.status}</span>
      </td>
      <td className="px-3 py-2.5 text-gray-500 italic text-[10px]">{p.catatanDirektur || "—"}</td>
      {showAksi && (
        <td className="px-3 py-2.5 flex gap-1.5">
          <button onClick={() => openModal(p.id, "Disetujui")} className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-[10px] px-2 py-1 rounded">
            <Check size={10} /> Setuju
          </button>
          <button onClick={() => openModal(p.id, "Ditolak")} className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white text-[10px] px-2 py-1 rounded">
            <XCircle size={10} /> Tolak
          </button>
        </td>
      )}
    </tr>
  );

  const thead = (withAksi: boolean) => (
    <tr className="bg-gray-50 text-gray-500">
      {["ID","Tanggal","Pengolah","Barang","Jumlah","Keterangan","Status","Catatan", withAksi ? "Aksi" : ""].filter(Boolean).map(h => (
        <th key={h} className="text-left px-3 py-2 text-xs">{h}</th>
      ))}
    </tr>
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Menunggu persetujuan */}
      <div className="bg-white rounded-lg shadow p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700">Menunggu Persetujuan</h3>
          {pending.length > 0 && (
            <span className="bg-yellow-100 text-yellow-700 text-xs font-medium px-2.5 py-0.5 rounded-full">{pending.length} item</span>
          )}
        </div>
        {pending.length === 0 ? (
          <p className="text-xs text-gray-400 py-4 text-center">Tidak ada pengajuan yang menunggu persetujuan.</p>
        ) : (
          <table className="w-full text-xs">
            <thead>{thead(true)}</thead>
            <tbody>{pending.map(p => <TabelRow key={p.id} p={p} showAksi />)}</tbody>
          </table>
        )}
      </div>

      {/* Riwayat */}
      <div className="bg-white rounded-lg shadow p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Riwayat Persetujuan</h3>
        <table className="w-full text-xs">
          <thead>{thead(false)}</thead>
          <tbody>{selesai.map(p => <TabelRow key={p.id} p={p} showAksi={false} />)}</tbody>
        </table>
      </div>

      {modalId && (
        <Modal
          title={aksi === "Disetujui" ? "Konfirmasi Persetujuan" : "Konfirmasi Penolakan"}
          onClose={() => setModalId(null)} onSave={handleSave}
          saveLabel={aksi === "Disetujui" ? "Setujui" : "Tolak"}
        >
          <p className="text-xs text-gray-600">
            {aksi === "Disetujui" ? "Anda akan menyetujui pengajuan ini." : "Anda akan menolak pengajuan ini."}
          </p>
          <Field label="Catatan (opsional)">
            <Input value={catatan} onChange={e => setCatatan(e.target.value)} placeholder="Catatan untuk pengolah barang" />
          </Field>
        </Modal>
      )}
    </div>
  );
}
