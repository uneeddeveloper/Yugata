import { USERS, ROLE_LABEL, ROLE_COLOR } from "../types/auth";
import { ShieldCheck, Package, Eye } from "lucide-react";

const HAK_AKSES = [
  { role: "admin", label: "Administrator", icon: <ShieldCheck size={14} />, color: "bg-purple-100 text-purple-700", pages: ["Dashboard", "Data Barang ATK", "Permohonan ATK", "Pengeluaran ATK", "Laporan", "Manajemen Pengguna"] },
  { role: "pengolah", label: "Pengolah Barang", icon: <Package size={14} />, color: "bg-blue-100 text-blue-700", pages: ["Dashboard", "Data Barang ATK", "Permohonan ATK", "Pengeluaran ATK"] },
  { role: "direktur", label: "Direktur", icon: <Eye size={14} />, color: "bg-amber-100 text-amber-700", pages: ["Dashboard", "Laporan"] },
];

export function ManajemenPengguna() {
  return (
    <div className="flex flex-col gap-5">
      {/* Daftar pengguna */}
      <div className="bg-white rounded-lg shadow p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Daftar Pengguna Sistem</h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-500">
              <th className="text-left px-3 py-2">No</th>
              <th className="text-left px-3 py-2">Nama Lengkap</th>
              <th className="text-left px-3 py-2">Username</th>
              <th className="text-left px-3 py-2">Jabatan</th>
              <th className="text-left px-3 py-2">Peran</th>
              <th className="text-left px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {USERS.map((u, i) => (
              <tr key={u.username} className="border-b last:border-0">
                <td className="px-3 py-3 text-gray-500">{i + 1}</td>
                <td className="px-3 py-3 font-medium text-gray-700">{u.nama}</td>
                <td className="px-3 py-3 text-gray-500 font-mono">{u.username}</td>
                <td className="px-3 py-3 text-gray-600">{u.jabatan}</td>
                <td className="px-3 py-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${ROLE_COLOR[u.role]} text-white`}>
                    {ROLE_LABEL[u.role]}
                  </span>
                </td>
                <td className="px-3 py-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-green-100 text-green-700">Aktif</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Hak akses per peran */}
      <div className="bg-white rounded-lg shadow p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Hak Akses per Peran</h3>
        <div className="grid grid-cols-3 gap-4">
          {HAK_AKSES.map((h) => (
            <div key={h.role} className="border border-gray-100 rounded-lg p-4">
              <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium mb-3 ${h.color}`}>
                {h.icon}
                {h.label}
              </div>
              <ul className="flex flex-col gap-1.5">
                {h.pages.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-xs text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
