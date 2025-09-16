import { ReactNode } from "react";
export default function Card({ title, children, footer }: { title?: string, children: ReactNode, footer?: ReactNode }) {
  return (
    <section className="card p-4">
      {title && <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3">{title}</h3>}
      <div>{children}</div>
      {footer && <div className="mt-3">{footer}</div>}
    </section>
  )
}