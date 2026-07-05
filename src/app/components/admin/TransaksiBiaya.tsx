import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { type TransaksiBiaya } from "../../types/data";
import { PageTable } from "../shared/PageTable";
import { Modal, Field, Input } from "../shared/Modal";

const empty = (): Omit<TransaksiBiaya, "id" | "total"> => ({
  tanggal: new Date().toISOString().split("T")[0],
  barang: "", jumlah: 0, satuan: "", hargaSatuan: 0, divisi: "", keterangan: "",
});

export function TransaksiBiaya() {
  const { biaya, setBiaya } = useApp();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [editId, setEditId] = useState("");
  const [form, setForm] = useState(empty());

  const filtered = biaya.filter(b =>
    b.barang.toLowerCase().includes(search.toLowerCase()) ||
    b.divisi.toLowerCase().includes(search.toLowerCase())
  );

  const totalKeseluruhan = filtered.reduce((s, b) => s + b.total, 0);
  const f = (k: string, v: string | number) => setForm(prev => ({ ...prev, [k]: v }));

  const openAdd = () => { setForm(empty()); setModal("add"); };
  const openEdit = (b: TransaksiBiaya) => {
    setEditId(b.id);
    setForm({ tanggal: b.tanggal, barang: b.barang, jumlah: b.jumlah, satuan: b.satuan, hargaSatuan: b.hargaSatuan, divisi: b.divisi, keterangan: b.keterangan });
    setModal("edit");
  };

  const save = () => {
    if (!form.barang) return;
    const total = +form.jumlah * +form.hargaSatuan;
    if (modal === "add") {
      const id = `BIA-${String(biaya.length + 1).padStart(3, "0")}`;
      setBiaya([...biaya, { id, ...form, total, jumlah: +form.jumlah, hargaSatuan: +form.hargaSatuan }]);
    } else {
      setBiaya(biaya.map(b => b.id === editId ? { ...b, ...form, total, jumlah: +form.jumlah, hargaSatuan: +form.hargaSatuan } : b));
    }
    setModal(null);
  };

  const del = (id: string) => { if (confirm("Hapus transaksi biaya ini?")) setBiaya(biaya.filter(b => b.id !== id)); };

  const excelRows = filtered.map(b => [b.id, b.tanggal, b.barang, b.jumlah, b.satuan, b.hargaSatuan, b.total, b.divisi, b.keterangan]);

  return (
    <>
      <div className="bg-amber-600 text-white rounded-lg p-4 flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-amber-200">Total Biaya ATK</p>
          <p className="text-2xl font-bold mt-0.5">Rp {totalKeseluruhan.toLocaleString("id-ID")}</p>
        </div>
        <p className="text-amber-200 text-sm">{biaya.length} transaksi</p>
      </div>

      <PageTable
        title="Transaksi Biaya ATK"
        search={search} onSearch={setSearch}
        onAdd={openAdd} addLabel="Tambah Biaya"
        excelFilename="Transaksi_Biaya_ATK"
        excelHeaders={["ID","Tanggal","Barang","Jumlah","Satuan","Harga Satuan","Total","Divisi","Keterangan"]}
        excelRows={excelRows}
        pdfTitle="Transaksi Biaya ATK Yugata Arsitek"
      >
        <table className="w-full text-xs">
          <thead><tr className="bg-gray-50 text-gray-500">
            {["No","ID","Tanggal","Barang","Jumlah","Harga Satuan","Total","Divisi","Aksi"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.map((b, i) => (
              <tr key={b.id} className="border-b last:border-0">
                <td className="px-3 py-2.5 text-gray-400">{i + 1}</td>
                <td className="px-3 py-2.5 text-gray-500 font-mono">{b.id}</td>
                <td className="px-3 py-2.5 text-gray-600">{b.tanggal}</td>
                <td className="px-3 py-2.5 font-medium text-gray-700">{b.barang}</td>
                <td className="px-3 py-2.5 text-gray-600">{b.jumlah} {b.satuan}</td>
                <td className="px-3 py-2.5 text-gray-600">Rp {b.hargaSatuan.toLocaleString("id-ID")}</td>
                <td className="px-3 py-2.5 font-medium text-amber-700">Rp {b.total.toLocaleString("id-ID")}</td>
                <td className="px-3 py-2.5 text-gray-600">{b.divisi}</td>
                <td className="px-3 py-2.5 flex gap-1.5">
                  <button onClick={() => openEdit(b)} className="p-1 bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100"><Pencil size={12} /></button>
                  <button onClick={() => del(b.id)} className="p-1 bg-red-50 text-red-500 rounded hover:bg-red-100"><Trash2 size={12} /></button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr className="bg-gray-50 font-semibold">
            <td colSpan={6} className="px-3 py-2 text-gray-600 text-right text-xs">Total Keseluruhan:</td>
            <td className="px-3 py-2 text-amber-700 text-xs">Rp {totalKeseluruhan.toLocaleString("id-ID")}</td>
            <td colSpan={2} />
          </tr></tfoot>
        </table>
      </PageTable>

      {modal && (
        <Modal title={modal === "add" ? "Tambah Transaksi Biaya" : "Edit Transaksi Biaya"} onClose={() => setModal(null)} onSave={save}>
          <Field label="Tanggal"><Input type="date" value={form.tanggal} onChange={e => f("tanggal", e.target.value)} /></Field>
          <Field label="Nama Barang"><Input value={form.barang} onChange={e => f("barang", e.target.value)} /></Field>
          <Field label="Jumlah"><Input type="number" value={form.jumlah} onChange={e => f("jumlah", e.target.value)} /></Field>
          <Field label="Satuan"><Input value={form.satuan} onChange={e => f("satuan", e.target.value)} placeholder="Pcs / Rim / Box" /></Field>
          <Field label="Harga Satuan (Rp)"><Input type="number" value={form.hargaSatuan} onChange={e => f("hargaSatuan", e.target.value)} /></Field>
          <Field label="Divisi"><Input value={form.divisi} onChange={e => f("divisi", e.target.value)} placeholder="HRD / IT / Keuangan" /></Field>
          <Field label="Keterangan"><Input value={form.keterangan} onChange={e => f("keterangan", e.target.value)} /></Field>
          {+form.jumlah > 0 && +form.hargaSatuan > 0 && (
            <p className="text-xs text-amber-700 font-medium bg-amber-50 rounded px-3 py-2">
              Total: Rp {(+form.jumlah * +form.hargaSatuan).toLocaleString("id-ID")}
            </p>
          )}
        </Modal>
      )}
    </>
  );
}
