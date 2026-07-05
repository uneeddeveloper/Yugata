import { Bell, ChevronDown } from "lucide-react";
import { ROLE_LABEL, ROLE_COLOR, type Role } from "../types/auth";

interface TopbarProps {
  title: string;
  nama: string;
  role: Role;
}

export function Topbar({ title, nama, role }: TopbarProps) {
  const initials = nama.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  return (
    <header className="bg-white shadow-sm flex items-center justify-between px-6 py-3 shrink-0 border-b border-gray-100">
      <div>
        <h1 className="text-sm font-semibold text-gray-700">{title}</h1>
        <p className="text-[10px] text-gray-400 mt-0.5">Sistem Informasi Akuntansi ATK · Yugata Arsitek</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
          <Bell size={17} className="text-gray-500" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>
        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 rounded-lg px-2 py-1.5 transition-colors">
          <div className={`w-8 h-8 rounded-full ${ROLE_COLOR[role]} flex items-center justify-center text-white text-xs font-bold`}>
            {initials}
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-medium text-gray-700">{nama}</span>
            <span className="text-[10px] text-gray-400">{ROLE_LABEL[role]}</span>
          </div>
          <ChevronDown size={13} className="text-gray-400" />
        </div>
      </div>
    </header>
  );
}
