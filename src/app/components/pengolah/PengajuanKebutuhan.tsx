import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { type PengajuanKebutuhan } from "../../types/data";
import { PageTable } from "../shared/PageTable";
import { Modal, Field, Input } from "../shared/Modal";
import { exportToExcel, exportToPDF } from "../../utils/exportUtils";
import { Download, Printer } from "lucide-react";

const STATUS_BADGE: Record<string, string> = {
  Menunggu: "bg-yellow-100 text-yellow-700",
  Disetujui: "bg-green-100 text-green-700",
  Ditolak: "bg-red-100 text-red-700",
};

const empty = (): Omit<PengajuanKebutuhan, "id" | "status" | "catatanDirektur"> => ({
  tanggal: new Date().toISOString().split("T")[0],
  pengolah: "Budi Santoso",
  barang: "", jumlah: 0, satuan: "", keterangan: "",
});

export function PengajuanKebutuhan({ namaPengolah }: { namaPengolah: string }) {
  const { pengajuan, setPengajuan } = useApp();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ ...empty(), pengolah: namaPengolah });

  const filtered = pengajuan.filter(p =>
    p.barang.toLowerCase().includes(search.toLowerCase()) ||
    p.status.toLowerCase().includes(search.toLowerCase())
  );

  const f = (k: string, v: string | number) => setForm(prev => ({ ...prev, [k]: v }));

  const save = () => {
    if (!form.barang) return;
    const id = `AJU-${String(pengajuan.length + 1).padStart(3, "0")}`;
    setPengajuan([...pengajuan, { id, ...form, jumlah: +form.jumlah, status: "Menunggu", catatanDirektur: "" }]);
    setModal(false);
    setForm({ ...empty(), pengolah: namaPengolah });
  };

  const excelRows = filtered.map(p => [p.id, p.tanggal, p.pengolah, p.barang, p.jumlah, p.satuan, p.keterangan, p.status, p.catatanDirektur]);

  return (
    <>
      <div className="flex gap-2 mb-4 flex-wrap">
        <button onClick={() => exportToExcel("Pengajuan_Kebutuhan_ATK","Pengajuan",
          ["ID","Tanggal","Pengolah","Barang","Jumlah","Satuan","Keterangan","Status","Catatan Direktur"],
          excelRows
        )} className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs px-2.5 py-1.5 rounded"><Download size={12} /> Excel</button>
        <button onClick={() => exportToPDF("Pengajuan_Kebutuhan_ATK","Laporan Pengajuan Kebutuhan ATK Yugata Arsitek",
          ["ID","Tanggal","Barang","Jumlah","Status"],
          filtered.map(p => [p.id, p.tanggal, p.barang, `${p.jumlah} ${p.satuan}`, p.status])
        )} className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs px-2.5 py-1.5 rounded"><Printer size={12} /> PDF</button>
      </div>

      <PageTable
        title="Pengajuan Kebutuhan ATK"
        search={search} onSearch={setSearch}
        onAdd={() => setModal(true)} addLabel="Ajukan Kebutuhan"
      >
        <table className="w-full text-xs">
          <thead><tr className="bg-gray-50 text-gray-500">
            {["No","ID","Tanggal","Barang","Jumlah","Keterangan","Status","Catatan Direktur"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="px-3 py-2.5 text-gray-400">{i + 1}</td>
                <td className="px-3 py-2.5 text-gray-500 font-mono">{p.id}</td>
                <td className="px-3 py-2.5 text-gray-600">{p.tanggal}</td>
                <td className="px-3 py-2.5 font-medium text-gray-700">{p.barang}</td>
                <td className="px-3 py-2.5 text-gray-600">{p.jumlah} {p.satuan}</td>
                <td className="px-3 py-2.5 text-gray-500">{p.keterangan}</td>
                <td className="px-3 py-2.5">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${STATUS_BADGE[p.status]}`}>{p.status}</span>
                </td>
                <td className="px-3 py-2.5 text-gray-500 italic">{p.catatanDirektur || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageTable>

      {modal && (
        <Modal title="Ajukan Kebutuhan ATK" onClose={() => setModal(false)} onSave={save} saveLabel="Kirim Pengajuan">
          <Field label="Tanggal"><Input type="date" value={form.tanggal} onChange={e => f("tanggal", e.target.value)} /></Field>
          <Field label="Nama Barang"><Input value={form.barang} onChange={e => f("barang", e.target.value)} placeholder="Nama ATK yang dibutuhkan" /></Field>
          <Field label="Jumlah"><Input type="number" value={form.jumlah} onChange={e => f("jumlah", e.target.value)} /></Field>
          <Field label="Satuan"><Input value={form.satuan} onChange={e => f("satuan", e.target.value)} placeholder="Pcs / Rim / Box" /></Field>
          <Field label="Keterangan"><Input value={form.keterangan} onChange={e => f("keterangan", e.target.value)} placeholder="Alasan pengajuan" /></Field>
        </Modal>
      )}
    </>
  );
}
