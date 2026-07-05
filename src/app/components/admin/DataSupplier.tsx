import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { type Supplier } from "../../types/data";
import { PageTable } from "../shared/PageTable";
import { Modal, Field, Input } from "../shared/Modal";

const empty = (): Omit<Supplier, "id"> => ({ nama: "", kontak: "", alamat: "", email: "", keterangan: "" });

export function DataSupplier() {
  const { supplier, setSupplier } = useApp();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [editId, setEditId] = useState("");
  const [form, setForm] = useState(empty());

  const filtered = supplier.filter(s =>
    s.nama.toLowerCase().includes(search.toLowerCase()) ||
    s.kontak.includes(search)
  );

  const f = (k: keyof typeof form, v: string) => setForm(prev => ({ ...prev, [k]: v }));
  const openAdd = () => { setForm(empty()); setModal("add"); };
  const openEdit = (s: Supplier) => { setEditId(s.id); setForm({ nama: s.nama, kontak: s.kontak, alamat: s.alamat, email: s.email, keterangan: s.keterangan }); setModal("edit"); };

  const save = () => {
    if (!form.nama) return;
    if (modal === "add") {
      const id = `SUP-${String(supplier.length + 1).padStart(3, "0")}`;
      setSupplier([...supplier, { id, ...form }]);
    } else {
      setSupplier(supplier.map(s => s.id === editId ? { ...s, ...form } : s));
    }
    setModal(null);
  };

  const del = (id: string) => { if (confirm("Hapus supplier ini?")) setSupplier(supplier.filter(s => s.id !== id)); };

  const excelRows = filtered.map(s => [s.id, s.nama, s.kontak, s.email, s.alamat, s.keterangan]);

  return (
    <>
      <PageTable
        title="Data Supplier ATK"
        search={search} onSearch={setSearch}
        onAdd={openAdd} addLabel="Tambah Supplier"
        excelFilename="Data_Supplier" excelHeaders={["ID","Nama Supplier","Kontak","Email","Alamat","Keterangan"]} excelRows={excelRows}
        pdfTitle="Data Supplier Yugata Arsitek"
      >
        <table className="w-full text-xs">
          <thead><tr className="bg-gray-50 text-gray-500">
            {["No","ID","Nama Supplier","Kontak","Email","Alamat","Aksi"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={s.id} className="border-b last:border-0">
                <td className="px-3 py-2.5 text-gray-400">{i + 1}</td>
                <td className="px-3 py-2.5 text-gray-500 font-mono">{s.id}</td>
                <td className="px-3 py-2.5 font-medium text-gray-700">{s.nama}</td>
                <td className="px-3 py-2.5 text-gray-600">{s.kontak}</td>
                <td className="px-3 py-2.5 text-gray-600">{s.email}</td>
                <td className="px-3 py-2.5 text-gray-500 max-w-[180px] truncate">{s.alamat}</td>
                <td className="px-3 py-2.5 flex gap-1.5">
                  <button onClick={() => openEdit(s)} className="p-1 bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100"><Pencil size={12} /></button>
                  <button onClick={() => del(s.id)} className="p-1 bg-red-50 text-red-500 rounded hover:bg-red-100"><Trash2 size={12} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageTable>

      {modal && (
        <Modal title={modal === "add" ? "Tambah Supplier" : "Edit Supplier"} onClose={() => setModal(null)} onSave={save}>
          <Field label="Nama Supplier"><Input value={form.nama} onChange={e => f("nama", e.target.value)} placeholder="Nama perusahaan supplier" /></Field>
          <Field label="No. Kontak"><Input value={form.kontak} onChange={e => f("kontak", e.target.value)} placeholder="08xxxxxxxxxx" /></Field>
          <Field label="Email"><Input type="email" value={form.email} onChange={e => f("email", e.target.value)} placeholder="email@supplier.com" /></Field>
          <Field label="Alamat"><Input value={form.alamat} onChange={e => f("alamat", e.target.value)} placeholder="Alamat lengkap" /></Field>
          <Field label="Keterangan"><Input value={form.keterangan} onChange={e => f("keterangan", e.target.value)} placeholder="Opsional" /></Field>
        </Modal>
      )}
    </>
  );
}
