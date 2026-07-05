import { type ReactNode } from "react";
import { Search, Plus, Download } from "lucide-react";
import { exportToExcel, exportToPDF } from "../../utils/exportUtils";

interface PageTableProps {
  title: string;
  search: string;
  onSearch: (v: string) => void;
  onAdd?: () => void;
  addLabel?: string;
  excelFilename?: string;
  excelHeaders?: string[];
  excelRows?: (string | number)[][];
  pdfTitle?: string;
  children: ReactNode;
}

export function PageTable({
  title, search, onSearch, onAdd, addLabel = "Tambah",
  excelFilename, excelHeaders, excelRows, pdfTitle, children,
}: PageTableProps) {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h3 className="text-sm font-semibold text-gray-700">{title}</h3>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search size={13} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari..."
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              className="border border-gray-300 rounded pl-7 pr-3 py-1.5 text-xs outline-none focus:border-purple-500 w-44"
            />
          </div>
          {excelFilename && excelHeaders && excelRows && (
            <>
              <button
                onClick={() => exportToExcel(excelFilename, title, excelHeaders, excelRows!)}
                className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs px-2.5 py-1.5 rounded transition-colors"
              >
                <Download size={12} /> Excel
              </button>
              <button
                onClick={() => exportToPDF(excelFilename, pdfTitle ?? title, excelHeaders, excelRows!.map(r => r.map(String)))}
                className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs px-2.5 py-1.5 rounded transition-colors"
              >
                <Download size={12} /> PDF
              </button>
            </>
          )}
          {onAdd && (
            <button
              onClick={onAdd}
              className="flex items-center gap-1 bg-purple-700 hover:bg-purple-800 text-white text-xs px-2.5 py-1.5 rounded transition-colors"
            >
              <Plus size={12} /> {addLabel}
            </button>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}
