import { ReactNode } from "react";

export default function Table({ columns, children }: { columns: string[], children: ReactNode }) {
  return (
    <div className="card overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 dark:bg-slate-700 text-left">
          <tr>
            {columns.map(c => <th key={c} className="px-4 py-2 font-medium">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {children}
        </tbody>
      </table>
    </div>
  );
}