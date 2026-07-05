import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { type TransaksiPembelian } from "../../types/data";
import { PageTable } from "../shared/PageTable";
import { Modal, Field, Input, Select } from "../shared/Modal";

const empty = (): Omit<TransaksiPembelian, "id" | "namaSupplier" | "total"> => ({
  tanggal: new Date().toISOString().split("T")[0],
  idSupplier: "", barang: "", jumlah: 0, satuan: "", hargaSatuan: 0, keterangan: "",
});

export function TransaksiPembelian() {
  const { pembelian, setPembelian, supplier } = useApp();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [editId, setEditId] = useState("");
  const [form, setForm] = useState(empty());

  const filtered = pembelian.filter(p =>
    p.barang.toLowerCase().includes(search.toLowerCase()) ||
    p.namaSupplier.toLowerCase().includes(search.toLowerCase())
  );

  const totalKeseluruhan = filtered.reduce((s, p) => s + p.total, 0);
  const f = (k: string, v: string | number) => setForm(prev => ({ ...prev, [k]: v }));

  const openAdd = () => { setForm(empty()); setModal("add"); };
  const openEdit = (p: TransaksiPembelian) => {
    setEditId(p.id);
    setForm({ tanggal: p.tanggal, idSupplier: p.idSupplier, barang: p.barang, jumlah: p.jumlah, satuan: p.satuan, hargaSatuan: p.hargaSatuan, keterangan: p.keterangan });
    setModal("edit");
  };

  const save = () => {
    if (!form.barang || !form.idSupplier) return;
    const sup = supplier.find(s => s.id === form.idSupplier);
    const total = +form.jumlah * +form.hargaSatuan;
    if (modal === "add") {
      const id = `PBL-${String(pembelian.length + 1).padStart(3, "0")}`;
      setPembelian([...pembelian, { id, ...form, namaSupplier: sup?.nama ?? "", total, jumlah: +form.jumlah, hargaSatuan: +form.hargaSatuan }]);
    } else {
      setPembelian(pembelian.map(p => p.id === editId ? { ...p, ...form, namaSupplier: sup?.nama ?? p.namaSupplier, total, jumlah: +form.jumlah, hargaSatuan: +form.hargaSatuan } : p));
    }
    setModal(null);
  };

  const del = (id: string) => { if (confirm("Hapus transaksi ini?")) setPembelian(pembelian.filter(p => p.id !== id)); };

  const supplierOptions = supplier.map(s => ({ value: s.id, label: s.nama }));
  const excelRows = filtered.map(p => [p.id, p.tanggal, p.namaSupplier, p.barang, p.jumlah, p.satuan, p.hargaSatuan, p.total, p.keterangan]);

  return (
    <>
      <div className="bg-purple-700 text-white rounded-lg p-4 flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-purple-200">Total Pembelian</p>
          <p className="text-2xl font-bold mt-0.5">Rp {totalKeseluruhan.toLocaleString("id-ID")}</p>
        </div>
        <p className="text-purple-300 text-sm">{pembelian.length} transaksi</p>
      </div>

      <PageTable
        title="Transaksi Pembelian ATK"
        search={search} onSearch={setSearch}
        onAdd={openAdd} addLabel="Tambah Transaksi"
        excelFilename="Transaksi_Pembelian_ATK"
        excelHeaders={["ID","Tanggal","Supplier","Barang","Jumlah","Satuan","Harga Satuan","Total","Keterangan"]}
        excelRows={excelRows}
        pdfTitle="Transaksi Pembelian ATK Yugata Arsitek"
      >
        <table className="w-full text-xs">
          <thead><tr className="bg-gray-50 text-gray-500">
            {["No","ID","Tanggal","Supplier","Barang","Jumlah","Harga Satuan","Total","Aksi"].map(h => <th key={h} className="text-left px-3 py-2">{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="px-3 py-2.5 text-gray-400">{i + 1}</td>
                <td className="px-3 py-2.5 text-gray-500 font-mono">{p.id}</td>
                <td className="px-3 py-2.5 text-gray-600">{p.tanggal}</td>
                <td className="px-3 py-2.5 text-gray-600">{p.namaSupplier}</td>
                <td className="px-3 py-2.5 font-medium text-gray-700">{p.barang}</td>
                <td className="px-3 py-2.5 text-gray-600">{p.jumlah} {p.satuan}</td>
                <td className="px-3 py-2.5 text-gray-600">Rp {p.hargaSatuan.toLocaleString("id-ID")}</td>
                <td className="px-3 py-2.5 font-medium text-purple-700">Rp {p.total.toLocaleString("id-ID")}</td>
                <td className="px-3 py-2.5 flex gap-1.5">
                  <button onClick={() => openEdit(p)} className="p-1 bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100"><Pencil size={12} /></button>
                  <button onClick={() => del(p.id)} className="p-1 bg-red-50 text-red-500 rounded hover:bg-red-100"><Trash2 size={12} /></button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr className="bg-gray-50 font-semibold">
            <td colSpan={7} className="px-3 py-2 text-gray-600 text-right text-xs">Total Keseluruhan:</td>
            <td className="px-3 py-2 text-purple-700 text-xs">Rp {totalKeseluruhan.toLocaleString("id-ID")}</td>
            <td />
          </tr></tfoot>
        </table>
      </PageTable>

      {modal && (
        <Modal title={modal === "add" ? "Tambah Transaksi Pembelian" : "Edit Transaksi"} onClose={() => setModal(null)} onSave={save}>
          <Field label="Tanggal"><Input type="date" value={form.tanggal} onChange={e => f("tanggal", e.target.value)} /></Field>
          <Field label="Supplier"><Select value={form.idSupplier} onChange={e => f("idSupplier", e.target.value)} options={supplierOptions} /></Field>
          <Field label="Nama Barang"><Input value={form.barang} onChange={e => f("barang", e.target.value)} placeholder="Nama ATK yang dibeli" /></Field>
          <Field label="Jumlah"><Input type="number" value={form.jumlah} onChange={e => f("jumlah", e.target.value)} /></Field>
          <Field label="Satuan"><Input value={form.satuan} onChange={e => f("satuan", e.target.value)} placeholder="Pcs / Rim / Box" /></Field>
          <Field label="Harga Satuan (Rp)"><Input type="number" value={form.hargaSatuan} onChange={e => f("hargaSatuan", e.target.value)} /></Field>
          <Field label="Keterangan"><Input value={form.keterangan} onChange={e => f("keterangan", e.target.value)} placeholder="Opsional" /></Field>
          {form.jumlah > 0 && form.hargaSatuan > 0 && (
            <p className="text-xs text-purple-700 font-medium bg-purple-50 rounded px-3 py-2">
              Total: Rp {(+form.jumlah * +form.hargaSatuan).toLocaleString("id-ID")}
            </p>
          )}
        </Modal>
      )}
    </>
  );
}
