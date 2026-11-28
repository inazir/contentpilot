import React, { useState } from "react";
import TopBar from "./TopBar.jsx";
import Footer from "./Footer.jsx";
import SupportDialog from "../common/SupportDialog.jsx";

/**
 * AppShell
 * Wraps every page with the top bar, main content area, and footer.
 * Accepts `dark` prop to apply dark mode class on the root element.
 */
export default function AppShell({ children, dark, onToggleDark }) {
  const [supportOpen, setSupportOpen] = useState(false);
  const openSupport = () => setSupportOpen(true);

  return (
    <div className={`app-shell${dark ? " dark" : ""}`}>
      <TopBar
        dark={dark}
        onToggleDark={onToggleDark}
        onOpenSupport={openSupport}
      />
      <main className="app-main">{children}</main>
      <Footer onOpenSupport={openSupport} />
      <SupportDialog
        open={supportOpen}
        onClose={() => setSupportOpen(false)}
      />
    </div>
  );
}
