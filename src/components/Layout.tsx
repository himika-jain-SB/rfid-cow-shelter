import { ReactNode } from "react";


interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex">
      {/* Sidebar and topbar components */}
      <div className="flex-1">{children}</div>
    </div>
  );
}
