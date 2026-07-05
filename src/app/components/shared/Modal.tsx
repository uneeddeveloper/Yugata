import { type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  title: string;
  onClose: () => void;
  onSave: () => void;
  saveLabel?: string;
  children: ReactNode;
}

export function Modal({ title, onClose, onSave, saveLabel = "Simpan", children }: ModalProps) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-sm max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h4 className="text-sm font-semibold text-gray-700">{title}</h4>
          <button onClick={onClose}><X size={16} className="text-gray-400 hover:text-gray-600" /></button>
        </div>
        <div className="flex flex-col gap-3 px-5 py-4 overflow-y-auto">{children}</div>
        <div className="flex gap-2 px-5 py-4 border-t">
          <button onClick={onClose} className="flex-1 border border-gray-300 text-gray-600 text-xs py-2 rounded hover:bg-gray-50">Batal</button>
          <button onClick={onSave} className="flex-1 bg-purple-700 text-white text-xs py-2 rounded hover:bg-purple-800">{saveLabel}</button>
        </div>
      </div>
    </div>
  );
}

interface FieldProps { label: string; children: ReactNode }
export function Field({ label, children }: FieldProps) {
  return (
    <div>
      <label className="text-xs text-gray-500 mb-1 block font-medium">{label}</label>
      {children}
    </div>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export function Input(props: InputProps) {
  return (
    <input {...props} className="w-full border border-gray-300 rounded px-3 py-1.5 text-xs outline-none focus:border-purple-500" />
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> { options: { value: string; label: string }[] }
export function Select({ options, ...props }: SelectProps) {
  return (
    <select {...props} className="w-full border border-gray-300 rounded px-3 py-1.5 text-xs outline-none focus:border-purple-500 bg-white">
      <option value="">-- Pilih --</option>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}
