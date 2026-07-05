// ── Pengguna ─────────────────────────────────────────────
export interface Pengguna {
  id: string;
  nama: string;
  username: string;
  password: string;
  hakAkses: "admin" | "pengolah" | "direktur";
  status: "Aktif" | "Nonaktif";
}

// ── ATK ──────────────────────────────────────────────────
export interface ItemATK {
  id: string;
  nama: string;
  kategori: string;
  satuan: string;
  hargaSatuan: number;
  keterangan: string;
}

// ── Supplier ─────────────────────────────────────────────
export interface Supplier {
  id: string;
  nama: string;
  kontak: string;
  alamat: string;
  email: string;
  keterangan: string;
}

// ── Stok ATK ─────────────────────────────────────────────
export interface StokATK {
  id: string;
  idATK: string;
  namaATK: string;
  satuan: string;
  stokMasuk: number;
  stokKeluar: number;
  stokAkhir: number;
  tanggalUpdate: string;
}

// ── Transaksi Pembelian ───────────────────────────────────
export interface TransaksiPembelian {
  id: string;
  tanggal: string;
  idSupplier: string;
  namaSupplier: string;
  barang: string;
  jumlah: number;
  satuan: string;
  hargaSatuan: number;
  total: number;
  keterangan: string;
}

// ── Transaksi Biaya / Pengeluaran ─────────────────────────
export interface TransaksiBiaya {
  id: string;
  tanggal: string;
  barang: string;
  jumlah: number;
  satuan: string;
  hargaSatuan: number;
  total: number;
  divisi: string;
  keterangan: string;
}

// ── Pengajuan Kebutuhan ───────────────────────────────────
export interface PengajuanKebutuhan {
  id: string;
  tanggal: string;
  pengolah: string;
  barang: string;
  jumlah: number;
  satuan: string;
  keterangan: string;
  status: "Menunggu" | "Disetujui" | "Ditolak";
  catatanDirektur: string;
}

// ── Initial Data ──────────────────────────────────────────
export const initPengguna: Pengguna[] = [
  { id: "USR-001", nama: "Nila Sella", username: "admin", password: "Admin@123", hakAkses: "admin", status: "Aktif" },
  { id: "USR-002", nama: "Rizal", username: "pengolah", password: "Pengolah@123", hakAkses: "pengolah", status: "Aktif" },
  { id: "USR-003", nama: "Nistain Odop, S.T.", username: "direktur", password: "Direktur@123", hakAkses: "direktur", status: "Aktif" },
];

export const initATK: ItemATK[] = [
  { id: "ATK-001", nama: "Kertas A4 80gr", kategori: "Kertas", satuan: "Rim", hargaSatuan: 55000, keterangan: "Folio / A4" },
  { id: "ATK-002", nama: "Pulpen Pilot BPS-GP", kategori: "Alat Tulis", satuan: "Pcs", hargaSatuan: 8500, keterangan: "Warna hitam" },
  { id: "ATK-003", nama: "Toner HP LaserJet", kategori: "Printer", satuan: "Pcs", hargaSatuan: 450000, keterangan: "HP 85A" },
  { id: "ATK-004", nama: "Staples No.10", kategori: "Alat Kantor", satuan: "Box", hargaSatuan: 12000, keterangan: "-" },
  { id: "ATK-005", nama: "Map Folder Plastik", kategori: "Pengarsipan", satuan: "Pcs", hargaSatuan: 7500, keterangan: "Warna bening" },
  { id: "ATK-006", nama: "Spidol Whiteboard", kategori: "Alat Tulis", satuan: "Pcs", hargaSatuan: 15000, keterangan: "Snowman" },
  { id: "ATK-007", nama: "Penggaris 30cm", kategori: "Alat Tulis", satuan: "Pcs", hargaSatuan: 6000, keterangan: "-" },
  { id: "ATK-008", nama: "Gunting Besar", kategori: "Alat Kantor", satuan: "Pcs", hargaSatuan: 25000, keterangan: "-" },
];

export const initSupplier: Supplier[] = [
  { id: "SUP-001", nama: "PT. Sinar Agung Sejahtera", kontak: "081234567890", alamat: "Jl. Gajah Mada No.12, Pontianak", email: "sinar.agung@mail.com", keterangan: "Supplier utama ATK" },
  { id: "SUP-002", nama: "UD. Berkah Stationery", kontak: "082345678901", alamat: "Jl. Tanjungpura No.45, Pontianak", email: "berkah.stat@mail.com", keterangan: "Kertas & alat tulis" },
  { id: "SUP-003", nama: "CV. Mitra Kantor", kontak: "085678901234", alamat: "Jl. Ahmad Yani No.7, Pontianak", email: "mitra.kantor@mail.com", keterangan: "Printer & toner" },
];

export const initStok: StokATK[] = [
  { id: "STK-001", idATK: "ATK-001", namaATK: "Kertas A4 80gr", satuan: "Rim", stokMasuk: 50, stokKeluar: 5, stokAkhir: 45, tanggalUpdate: "2026-06-01" },
  { id: "STK-002", idATK: "ATK-002", namaATK: "Pulpen Pilot BPS-GP", satuan: "Pcs", stokMasuk: 150, stokKeluar: 30, stokAkhir: 120, tanggalUpdate: "2026-06-01" },
  { id: "STK-003", idATK: "ATK-003", namaATK: "Toner HP LaserJet", satuan: "Pcs", stokMasuk: 10, stokKeluar: 5, stokAkhir: 5, tanggalUpdate: "2026-06-03" },
  { id: "STK-004", idATK: "ATK-004", namaATK: "Staples No.10", satuan: "Box", stokMasuk: 40, stokKeluar: 10, stokAkhir: 30, tanggalUpdate: "2026-06-05" },
  { id: "STK-005", idATK: "ATK-005", namaATK: "Map Folder Plastik", satuan: "Pcs", stokMasuk: 100, stokKeluar: 20, stokAkhir: 80, tanggalUpdate: "2026-06-05" },
  { id: "STK-006", idATK: "ATK-006", namaATK: "Spidol Whiteboard", satuan: "Pcs", stokMasuk: 30, stokKeluar: 5, stokAkhir: 25, tanggalUpdate: "2026-06-07" },
];

export const initPembelian: TransaksiPembelian[] = [
  // Januari — total 95.000
  { id: "PBL-001", tanggal: "2026-01-05", idSupplier: "SUP-002", namaSupplier: "UD. Berkah Stationery", barang: "Kertas HVS 70gr", jumlah: 1, satuan: "Rim", hargaSatuan: 48000, total: 48000, keterangan: "Stok awal tahun" },
  { id: "PBL-002", tanggal: "2026-01-10", idSupplier: "SUP-001", namaSupplier: "PT. Sinar Agung Sejahtera", barang: "Pulpen Standardgraph", jumlah: 5, satuan: "Pcs", hargaSatuan: 7000, total: 35000, keterangan: "Kebutuhan awal tahun" },
  // Februari — total 125.000
  { id: "PBL-003", tanggal: "2026-02-03", idSupplier: "SUP-003", namaSupplier: "CV. Mitra Kantor", barang: "Toner Canon Cartridge", jumlah: 1, satuan: "Pcs", hargaSatuan: 80000, total: 80000, keterangan: "Restock toner" },
  { id: "PBL-004", tanggal: "2026-02-14", idSupplier: "SUP-002", namaSupplier: "UD. Berkah Stationery", barang: "Buku Tulis 40lbr", jumlah: 10, satuan: "Pcs", hargaSatuan: 4500, total: 45000, keterangan: "Kebutuhan notulen" },
  // Maret — total 155.000
  { id: "PBL-005", tanggal: "2026-03-02", idSupplier: "SUP-001", namaSupplier: "PT. Sinar Agung Sejahtera", barang: "Kertas A4 80gr", jumlah: 1, satuan: "Rim", hargaSatuan: 55000, total: 55000, keterangan: "Pembelian Q1" },
  { id: "PBL-006", tanggal: "2026-03-15", idSupplier: "SUP-003", namaSupplier: "CV. Mitra Kantor", barang: "Ink Refill Printer", jumlah: 1, satuan: "Pcs", hargaSatuan: 75000, total: 75000, keterangan: "Tinta printer" },
  // April — total 90.000
  { id: "PBL-007", tanggal: "2026-04-04", idSupplier: "SUP-002", namaSupplier: "UD. Berkah Stationery", barang: "Amplop Coklat A4", jumlah: 30, satuan: "Pcs", hargaSatuan: 1200, total: 36000, keterangan: "Pengiriman dokumen" },
  { id: "PBL-008", tanggal: "2026-04-18", idSupplier: "SUP-001", namaSupplier: "PT. Sinar Agung Sejahtera", barang: "Spidol Permanent", jumlah: 3, satuan: "Pcs", hargaSatuan: 12000, total: 36000, keterangan: "Kebutuhan lapangan" },
  // Mei — total 98.000
  { id: "PBL-009", tanggal: "2026-05-06", idSupplier: "SUP-003", namaSupplier: "CV. Mitra Kantor", barang: "Toner HP LaserJet", jumlah: 1, satuan: "Pcs", hargaSatuan: 80000, total: 80000, keterangan: "Restock toner" },
  { id: "PBL-010", tanggal: "2026-05-20", idSupplier: "SUP-002", namaSupplier: "UD. Berkah Stationery", barang: "Penjepit Kertas Besar", jumlah: 1, satuan: "Box", hargaSatuan: 18000, total: 18000, keterangan: "Alat klip" },
  // Juni — total 195.000
  { id: "PBL-011", tanggal: "2026-06-01", idSupplier: "SUP-001", namaSupplier: "PT. Sinar Agung Sejahtera", barang: "Kertas A4 80gr", jumlah: 1, satuan: "Rim", hargaSatuan: 55000, total: 55000, keterangan: "Pembelian bulanan" },
  { id: "PBL-012", tanggal: "2026-06-03", idSupplier: "SUP-002", namaSupplier: "UD. Berkah Stationery", barang: "Pulpen Pilot BPS-GP", jumlah: 5, satuan: "Pcs", hargaSatuan: 8500, total: 42500, keterangan: "Restock" },
  { id: "PBL-013", tanggal: "2026-06-05", idSupplier: "SUP-003", namaSupplier: "CV. Mitra Kantor", barang: "Toner HP LaserJet", jumlah: 1, satuan: "Pcs", hargaSatuan: 80000, total: 80000, keterangan: "Printer toner" },
];

export const initBiaya: TransaksiBiaya[] = [
  // Januari
  { id: "BIA-001", tanggal: "2026-01-07", barang: "Kertas HVS 70gr", jumlah: 1, satuan: "Rim", hargaSatuan: 48000, total: 48000, divisi: "Admin", keterangan: "Cetak surat" },
  { id: "BIA-002", tanggal: "2026-01-12", barang: "Pulpen Standardgraph", jumlah: 5, satuan: "Pcs", hargaSatuan: 7000, total: 35000, divisi: "HRD", keterangan: "Distribusi karyawan baru" },
  // Februari
  { id: "BIA-003", tanggal: "2026-02-05", barang: "Toner Canon Cartridge", jumlah: 1, satuan: "Pcs", hargaSatuan: 80000, total: 80000, divisi: "IT", keterangan: "Printer operasional" },
  { id: "BIA-004", tanggal: "2026-02-17", barang: "Buku Tulis 40lbr", jumlah: 5, satuan: "Pcs", hargaSatuan: 4500, total: 22500, divisi: "Admin", keterangan: "Notulen rapat" },
  // Maret
  { id: "BIA-005", tanggal: "2026-03-04", barang: "Kertas A4 80gr", jumlah: 1, satuan: "Rim", hargaSatuan: 55000, total: 55000, divisi: "Arsitektur", keterangan: "Cetak gambar kerja" },
  { id: "BIA-006", tanggal: "2026-03-18", barang: "Ink Refill Printer", jumlah: 1, satuan: "Pcs", hargaSatuan: 75000, total: 75000, divisi: "IT", keterangan: "Printer desain" },
  // April
  { id: "BIA-007", tanggal: "2026-04-06", barang: "Amplop Coklat A4", jumlah: 20, satuan: "Pcs", hargaSatuan: 1200, total: 24000, divisi: "Admin", keterangan: "Pengiriman proposal" },
  { id: "BIA-008", tanggal: "2026-04-20", barang: "Spidol Permanent", jumlah: 3, satuan: "Pcs", hargaSatuan: 12000, total: 36000, divisi: "Arsitektur", keterangan: "Marking lapangan" },
  // Mei
  { id: "BIA-009", tanggal: "2026-05-08", barang: "Toner HP LaserJet", jumlah: 1, satuan: "Pcs", hargaSatuan: 80000, total: 80000, divisi: "IT", keterangan: "Cetak laporan bulanan" },
  { id: "BIA-010", tanggal: "2026-05-22", barang: "Penjepit Kertas Besar", jumlah: 1, satuan: "Box", hargaSatuan: 18000, total: 18000, divisi: "Keuangan", keterangan: "Pengarsipan Q1" },
  // Juni
  { id: "BIA-011", tanggal: "2026-06-01", barang: "Kertas A4 80gr", jumlah: 1, satuan: "Rim", hargaSatuan: 55000, total: 55000, divisi: "HRD", keterangan: "Cetak dokumen" },
  { id: "BIA-012", tanggal: "2026-06-03", barang: "Pulpen Pilot BPS-GP", jumlah: 5, satuan: "Pcs", hargaSatuan: 8500, total: 42500, divisi: "IT", keterangan: "Stok habis" },
  { id: "BIA-013", tanggal: "2026-06-07", barang: "Staples No.10", jumlah: 2, satuan: "Box", hargaSatuan: 12000, total: 24000, divisi: "Keuangan", keterangan: "-" },
  { id: "BIA-014", tanggal: "2026-06-09", barang: "Spidol Whiteboard", jumlah: 2, satuan: "Pcs", hargaSatuan: 15000, total: 30000, divisi: "Admin", keterangan: "-" },
];

export const initPengajuan: PengajuanKebutuhan[] = [
  // Januari
  { id: "AJU-J01", tanggal: "2026-01-08", pengolah: "Rizal", barang: "Kertas HVS 70gr", jumlah: 2, satuan: "Rim", keterangan: "Kebutuhan awal tahun", status: "Disetujui", catatanDirektur: "Disetujui sesuai kebutuhan" },
  { id: "AJU-J02", tanggal: "2026-01-15", pengolah: "Rizal", barang: "Pulpen Standardgraph", jumlah: 10, satuan: "Pcs", keterangan: "Distribusi karyawan", status: "Disetujui", catatanDirektur: "Disetujui" },
  // Februari
  { id: "AJU-F01", tanggal: "2026-02-06", pengolah: "Rizal", barang: "Toner Canon Cartridge", jumlah: 2, satuan: "Pcs", keterangan: "Printer operasional", status: "Disetujui", catatanDirektur: "Disetujui sesuai anggaran" },
  { id: "AJU-F02", tanggal: "2026-02-18", pengolah: "Rizal", barang: "Buku Tulis 40lbr", jumlah: 20, satuan: "Pcs", keterangan: "Notulen rapat", status: "Ditolak", catatanDirektur: "Stok masih tersedia" },
  // Maret
  { id: "AJU-M01", tanggal: "2026-03-05", pengolah: "Rizal", barang: "Kertas A4 80gr", jumlah: 5, satuan: "Rim", keterangan: "Cetak gambar kerja Q1", status: "Disetujui", catatanDirektur: "Disetujui" },
  { id: "AJU-M02", tanggal: "2026-03-20", pengolah: "Rizal", barang: "Ink Refill Printer", jumlah: 3, satuan: "Pcs", keterangan: "Printer desain", status: "Disetujui", catatanDirektur: "Disetujui sesuai kebutuhan" },
  // April
  { id: "AJU-A01", tanggal: "2026-04-07", pengolah: "Rizal", barang: "Amplop Coklat A4", jumlah: 50, satuan: "Pcs", keterangan: "Pengiriman proposal proyek", status: "Disetujui", catatanDirektur: "Disetujui" },
  { id: "AJU-A02", tanggal: "2026-04-21", pengolah: "Rizal", barang: "Spidol Permanent", jumlah: 10, satuan: "Pcs", keterangan: "Kebutuhan lapangan", status: "Menunggu", catatanDirektur: "" },
  // Mei
  { id: "AJU-E01", tanggal: "2026-05-09", pengolah: "Rizal", barang: "Toner HP LaserJet", jumlah: 2, satuan: "Pcs", keterangan: "Cetak laporan bulanan", status: "Disetujui", catatanDirektur: "Disetujui sesuai anggaran" },
  { id: "AJU-E02", tanggal: "2026-05-23", pengolah: "Rizal", barang: "Penjepit Kertas Besar", jumlah: 3, satuan: "Box", keterangan: "Pengarsipan Q1", status: "Disetujui", catatanDirektur: "Disetujui" },
  // Juni
  { id: "AJU-001", tanggal: "2026-06-10", pengolah: "Rizal", barang: "Kertas A4 80gr", jumlah: 10, satuan: "Rim", keterangan: "Stok menipis", status: "Disetujui", catatanDirektur: "Disetujui sesuai kebutuhan" },
  { id: "AJU-002", tanggal: "2026-06-11", pengolah: "Rizal", barang: "Toner HP LaserJet", jumlah: 3, satuan: "Pcs", keterangan: "Printer operasional", status: "Menunggu", catatanDirektur: "" },
  { id: "AJU-003", tanggal: "2026-06-12", pengolah: "Rizal", barang: "Pulpen Pilot", jumlah: 50, satuan: "Pcs", keterangan: "Karyawan baru", status: "Ditolak", catatanDirektur: "Stok masih cukup" },
];
