import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { exportToPDF } from "../../utils/exportUtils";
import { Printer } from "lucide-react";

export function PeriksaTransaksi() {
  const { biaya } = useApp();
  const [selected, setSelected] = useState<string | null>(null);

  const detail = biaya.find(b => b.id === selected);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-5">
        {/* Daftar transaksi */}
        <div className="bg-white rounded-lg shadow p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Daftar Transaksi Pengeluaran</h3>
          <div className="flex flex-col gap-1">
            {biaya.map(b => (
              <button
                key={b.id}
                onClick={() => setSelected(b.id)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs text-left transition-colors ${selected === b.id ? "bg-purple-50 border border-purple-300" : "hover:bg-gray-50 border border-transparent"}`}
              >
                <div>
                  <p className="font-medium text-gray-700">{b.barang}</p>
                  <p className="text-gray-400 mt-0.5">{b.id} · {b.tanggal} · {b.divisi}</p>
                </div>
                <p className="font-medium text-purple-700 shrink-0 ml-3">Rp {b.total.toLocaleString("id-ID")}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Detail transaksi */}
        <div className="bg-white rounded-lg shadow p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-700">Detail Transaksi</h3>
            {detail && (
              <button onClick={() => exportToPDF(`Transaksi_${detail.id}`, `Detail Transaksi ${detail.id} Yugata Arsitek`,
                ["Field","Nilai"],
                [
                  ["ID Transaksi", detail.id],
                  ["Tanggal", detail.tanggal],
                  ["Nama Barang", detail.barang],
                  ["Jumlah", `${detail.jumlah} ${detail.satuan}`],
                  ["Harga Satuan", `Rp ${detail.hargaSatuan.toLocaleString("id-ID")}`],
                  ["Total", `Rp ${detail.total.toLocaleString("id-ID")}`],
                  ["Divisi", detail.divisi],
                  ["Keterangan", detail.keterangan],
                ]
              )} className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs px-2.5 py-1.5 rounded">
                <Printer size={12} /> Cetak
              </button>
            )}
          </div>
          {!detail ? (
            <div className="flex items-center justify-center h-48 text-xs text-gray-400">
              Pilih transaksi di sebelah kiri untuk melihat detail.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {[
                { label: "ID Transaksi", value: detail.id },
                { label: "Tanggal", value: detail.tanggal },
                { label: "Nama Barang", value: detail.barang },
                { label: "Jumlah", value: `${detail.jumlah} ${detail.satuan}` },
                { label: "Harga Satuan", value: `Rp ${detail.hargaSatuan.toLocaleString("id-ID")}` },
                { label: "Total", value: `Rp ${detail.total.toLocaleString("id-ID")}`, highlight: true },
                { label: "Divisi", value: detail.divisi },
                { label: "Keterangan", value: detail.keterangan || "—" },
              ].map(row => (
                <div key={row.label} className="flex items-center justify-between border-b pb-2 last:border-0">
                  <span className="text-xs text-gray-500">{row.label}</span>
                  <span className={`text-xs font-medium ${row.highlight ? "text-purple-700 text-sm" : "text-gray-700"}`}>{row.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
