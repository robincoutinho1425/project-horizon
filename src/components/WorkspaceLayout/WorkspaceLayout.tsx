import type { ReactNode } from "react";
import Sidebar from "../Sidebar/Sidebar";
import "./WorkspaceLayout.css";

interface WorkspaceLayoutProps {
  children: ReactNode;
}

function WorkspaceLayout({ children }: WorkspaceLayoutProps) {
  return (
    <div className="workspace-grid">
      <Sidebar />
      <main className="workspace-grid__content">{children}</main>
    </div>
  );
}

export default WorkspaceLayout;