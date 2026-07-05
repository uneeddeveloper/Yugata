import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { type Pengguna } from "../../types/data";
import { PageTable } from "../shared/PageTable";
import { Modal, Field, Input, Select } from "../shared/Modal";

const HAK_OPTIONS = [
  { value: "admin", label: "Administrator" },
  { value: "pengolah", label: "Pengolah Barang" },
  { value: "direktur", label: "Direktur" },
];

const STATUS_OPTIONS = [
  { value: "Aktif", label: "Aktif" },
  { value: "Nonaktif", label: "Nonaktif" },
];

const ROLE_BADGE: Record<string, string> = {
  admin: "bg-purple-100 text-purple-700",
  pengolah: "bg-blue-100 text-blue-700",
  direktur: "bg-amber-100 text-amber-700",
};

const ROLE_LABEL: Record<string, string> = {
  admin: "Administrator",
  pengolah: "Pengolah Barang",
  direktur: "Direktur",
};

const empty = (): Omit<Pengguna, "id"> => ({ nama: "", username: "", password: "", hakAkses: "pengolah", status: "Aktif" });

export function DataPengguna() {
  const { pengguna, setPengguna } = useApp();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [editId, setEditId] = useState("");
  const [form, setForm] = useState(empty());

  const filtered = pengguna.filter(p =>
    p.nama.toLowerCase().includes(search.toLowerCase()) ||
    p.username.toLowerCase().includes(search.toLowerCase())
  );

  const f = (k: keyof typeof form, v: string) => setForm(prev => ({ ...prev, [k]: v }));

  const openAdd = () => { setForm(empty()); setModal("add"); };
  const openEdit = (p: Pengguna) => { setEditId(p.id); setForm({ nama: p.nama, username: p.username, password: p.password, hakAkses: p.hakAkses, status: p.status }); setModal("edit"); };

  const save = () => {
    if (!form.nama || !form.username) return;
    if (modal === "add") {
      const id = `USR-${String(pengguna.length + 1).padStart(3, "0")}`;
      setPengguna([...pengguna, { id, ...form }]);
    } else {
      setPengguna(pengguna.map(p => p.id === editId ? { ...p, ...form } : p));
    }
    setModal(null);
  };

  const del = (id: string) => { if (confirm("Hapus pengguna ini?")) setPengguna(pengguna.filter(p => p.id !== id)); };

  const excelRows = filtered.map(p => [p.id, p.nama, p.username, ROLE_LABEL[p.hakAkses], p.status]);

  return (
    <>
      <PageTable
        title="Data Pengguna Sistem"
        search={search} onSearch={setSearch}
        onAdd={openAdd} addLabel="Tambah Pengguna"
        excelFilename="Data_Pengguna" excelHeaders={["ID","Nama","Username","Hak Akses","Status"]} excelRows={excelRows}
        pdfTitle="Data Pengguna Sistem Yugata Arsitek"
      >
        <table className="w-full text-xs">
          <thead><tr className="bg-gray-50 text-gray-500">
            {["No","ID","Nama Lengkap","Username","Hak Akses","Status","Aksi"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="px-3 py-2.5 text-gray-400">{i + 1}</td>
                <td className="px-3 py-2.5 text-gray-500 font-mono">{p.id}</td>
                <td className="px-3 py-2.5 font-medium text-gray-700">{p.nama}</td>
                <td className="px-3 py-2.5 text-gray-600">{p.username}</td>
                <td className="px-3 py-2.5">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${ROLE_BADGE[p.hakAkses]}`}>{ROLE_LABEL[p.hakAkses]}</span>
                </td>
                <td className="px-3 py-2.5">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${p.status === "Aktif" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{p.status}</span>
                </td>
                <td className="px-3 py-2.5 flex gap-1.5">
                  <button onClick={() => openEdit(p)} className="p-1 bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100"><Pencil size={12} /></button>
                  <button onClick={() => del(p.id)} className="p-1 bg-red-50 text-red-500 rounded hover:bg-red-100"><Trash2 size={12} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageTable>

      {modal && (
        <Modal title={modal === "add" ? "Tambah Pengguna" : "Edit Pengguna"} onClose={() => setModal(null)} onSave={save}>
          <Field label="Nama Lengkap"><Input value={form.nama} onChange={e => f("nama", e.target.value)} placeholder="Nama lengkap" /></Field>
          <Field label="Username"><Input value={form.username} onChange={e => f("username", e.target.value)} placeholder="Username" /></Field>
          <Field label="Password"><Input type="password" value={form.password} onChange={e => f("password", e.target.value)} placeholder="Password" /></Field>
          <Field label="Hak Akses"><Select value={form.hakAkses} onChange={e => f("hakAkses", e.target.value)} options={HAK_OPTIONS} /></Field>
          <Field label="Status"><Select value={form.status} onChange={e => f("status", e.target.value)} options={STATUS_OPTIONS} /></Field>
        </Modal>
      )}
    </>
  );
}
