export type Role = "admin" | "pengolah" | "direktur";

export interface User {
  username: string;
  password: string;
  nama: string;
  role: Role;
  jabatan: string;
}

export const USERS: User[] = [
  { username: "admin",    password: "Admin@123",    nama: "Nila Sella",          role: "admin",    jabatan: "Administrator" },
  { username: "pengolah", password: "Pengolah@123", nama: "Rizal",               role: "pengolah", jabatan: "Pengolah Barang" },
  { username: "direktur", password: "Direktur@123", nama: "Nistain Odop, S.T.",  role: "direktur", jabatan: "Direktur" },
];

export const ROLE_PAGES: Record<Role, string[]> = {
  admin:    ["dashboard","pengguna","atk","supplier","stok","pembelian","biaya","laporan","laporan-tahunan-admin"],
  pengolah: ["dashboard","pengajuan","input-kebutuhan","persediaan","laporan-kebutuhan","laporan-tahunan-pengolah","pengeluaran"],
  direktur: ["dashboard","persetujuan","pantau-laporan","lap-pembelian","lap-pengeluaran","laporan-tahunan-direktur","cari-laporan","periksa-transaksi"],
};

export const PAGE_TITLES: Record<string, string> = {
  // Admin
  dashboard:       "Dashboard",
  pengguna:        "Data Pengguna",
  atk:             "Data ATK",
  supplier:        "Data Supplier",
  stok:            "Data Stok ATK",
  pembelian:       "Transaksi Pembelian ATK",
  biaya:           "Transaksi Biaya ATK",
  laporan:         "Laporan Pengeluaran",
  "laporan-tahunan-admin": "Laporan Tahunan",
  // Pengolah
  pengajuan:       "Pengajuan Kebutuhan",
  "input-kebutuhan": "Input Kebutuhan ATK",
  persediaan:      "Data Persediaan",
  "laporan-kebutuhan": "Laporan Kebutuhan ATK",
  "laporan-tahunan-pengolah": "Laporan Tahunan",
  pengeluaran:     "Data Pengeluaran",
  // Direktur
  persetujuan:     "Persetujuan Kebutuhan ATK",
  "pantau-laporan":"Pantau & Periksa Laporan",
  "lap-pembelian": "Laporan Pembelian",
  "lap-pengeluaran":"Laporan Pengeluaran Biaya ATK",
  "laporan-tahunan-direktur": "Laporan Tahunan",
  "cari-laporan":  "Pencarian Data Laporan",
  "periksa-transaksi": "Pemeriksaan Transaksi Pengeluaran",
};

export const ROLE_LABEL: Record<Role, string> = {
  admin:    "Administrator",
  pengolah: "Pengolah Barang",
  direktur: "Direktur",
};

export const ROLE_COLOR: Record<Role, string> = {
  admin:    "bg-purple-700",
  pengolah: "bg-blue-600",
  direktur: "bg-amber-600",
};
