import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { type ItemATK } from "../../types/data";
import { PageTable } from "../shared/PageTable";
import { Modal, Field, Input } from "../shared/Modal";

const empty = (): Omit<ItemATK, "id"> => ({ nama: "", kategori: "", satuan: "", hargaSatuan: 0, keterangan: "" });

export function DataATK() {
  const { atk, setAtk } = useApp();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [editId, setEditId] = useState("");
  const [form, setForm] = useState(empty());

  const filtered = atk.filter(a =>
    a.nama.toLowerCase().includes(search.toLowerCase()) ||
    a.kategori.toLowerCase().includes(search.toLowerCase())
  );

  const f = (k: keyof typeof form, v: string | number) => setForm(prev => ({ ...prev, [k]: v }));
  const openAdd = () => { setForm(empty()); setModal("add"); };
  const openEdit = (a: ItemATK) => { setEditId(a.id); setForm({ nama: a.nama, kategori: a.kategori, satuan: a.satuan, hargaSatuan: a.hargaSatuan, keterangan: a.keterangan }); setModal("edit"); };

  const save = () => {
    if (!form.nama) return;
    if (modal === "add") {
      const id = `ATK-${String(atk.length + 1).padStart(3, "0")}`;
      setAtk([...atk, { id, ...form }]);
    } else {
      setAtk(atk.map(a => a.id === editId ? { ...a, ...form } : a));
    }
    setModal(null);
  };

  const del = (id: string) => { if (confirm("Hapus data ATK ini?")) setAtk(atk.filter(a => a.id !== id)); };

  const excelRows = filtered.map(a => [a.id, a.nama, a.kategori, a.satuan, a.hargaSatuan, a.keterangan]);

  return (
    <>
      <PageTable
        title="Data Alat Tulis Kantor (ATK)"
        search={search} onSearch={setSearch}
        onAdd={openAdd} addLabel="Tambah ATK"
        excelFilename="Data_ATK" excelHeaders={["ID","Nama ATK","Kategori","Satuan","Harga Satuan","Keterangan"]} excelRows={excelRows}
        pdfTitle="Data ATK Yugata Arsitek"
      >
        <table className="w-full text-xs">
          <thead><tr className="bg-gray-50 text-gray-500">
            {["No","ID","Nama ATK","Kategori","Satuan","Harga Satuan","Keterangan","Aksi"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.map((a, i) => (
              <tr key={a.id} className="border-b last:border-0">
                <td className="px-3 py-2.5 text-gray-400">{i + 1}</td>
                <td className="px-3 py-2.5 text-gray-500 font-mono">{a.id}</td>
                <td className="px-3 py-2.5 font-medium text-gray-700">{a.nama}</td>
                <td className="px-3 py-2.5 text-gray-600">{a.kategori}</td>
                <td className="px-3 py-2.5 text-gray-600">{a.satuan}</td>
                <td className="px-3 py-2.5 text-gray-700">Rp {a.hargaSatuan.toLocaleString("id-ID")}</td>
                <td className="px-3 py-2.5 text-gray-500">{a.keterangan}</td>
                <td className="px-3 py-2.5 flex gap-1.5">
                  <button onClick={() => openEdit(a)} className="p-1 bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100"><Pencil size={12} /></button>
                  <button onClick={() => del(a.id)} className="p-1 bg-red-50 text-red-500 rounded hover:bg-red-100"><Trash2 size={12} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageTable>

      {modal && (
        <Modal title={modal === "add" ? "Tambah Data ATK" : "Edit Data ATK"} onClose={() => setModal(null)} onSave={save}>
          <Field label="Nama ATK"><Input value={form.nama} onChange={e => f("nama", e.target.value)} placeholder="Nama barang ATK" /></Field>
          <Field label="Kategori"><Input value={form.kategori} onChange={e => f("kategori", e.target.value)} placeholder="Kertas / Alat Tulis / dll" /></Field>
          <Field label="Satuan"><Input value={form.satuan} onChange={e => f("satuan", e.target.value)} placeholder="Pcs / Rim / Box" /></Field>
          <Field label="Harga Satuan (Rp)"><Input type="number" value={form.hargaSatuan} onChange={e => f("hargaSatuan", +e.target.value)} /></Field>
          <Field label="Keterangan"><Input value={form.keterangan} onChange={e => f("keterangan", e.target.value)} placeholder="Opsional" /></Field>
        </Modal>
      )}
    </>
  );
}
