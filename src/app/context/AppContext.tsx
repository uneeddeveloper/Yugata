import { createContext, useContext, useState, type ReactNode } from "react";
import {
  type Pengguna, type ItemATK, type Supplier, type StokATK,
  type TransaksiPembelian, type TransaksiBiaya, type PengajuanKebutuhan,
  initPengguna, initATK, initSupplier, initStok, initPembelian, initBiaya, initPengajuan,
} from "../types/data";

interface AppCtx {
  pengguna: Pengguna[]; setPengguna: (v: Pengguna[]) => void;
  atk: ItemATK[]; setAtk: (v: ItemATK[]) => void;
  supplier: Supplier[]; setSupplier: (v: Supplier[]) => void;
  stok: StokATK[]; setStok: (v: StokATK[]) => void;
  pembelian: TransaksiPembelian[]; setPembelian: (v: TransaksiPembelian[]) => void;
  biaya: TransaksiBiaya[]; setBiaya: (v: TransaksiBiaya[]) => void;
  pengajuan: PengajuanKebutuhan[]; setPengajuan: (v: PengajuanKebutuhan[]) => void;
}

const Ctx = createContext<AppCtx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [pengguna, setPengguna] = useState<Pengguna[]>(initPengguna);
  const [atk, setAtk] = useState<ItemATK[]>(initATK);
  const [supplier, setSupplier] = useState<Supplier[]>(initSupplier);
  const [stok, setStok] = useState<StokATK[]>(initStok);
  const [pembelian, setPembelian] = useState<TransaksiPembelian[]>(initPembelian);
  const [biaya, setBiaya] = useState<TransaksiBiaya[]>(initBiaya);
  const [pengajuan, setPengajuan] = useState<PengajuanKebutuhan[]>(initPengajuan);

  return (
    <Ctx.Provider value={{ pengguna, setPengguna, atk, setAtk, supplier, setSupplier, stok, setStok, pembelian, setPembelian, biaya, setBiaya, pengajuan, setPengajuan }}>
      {children}
    </Ctx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
