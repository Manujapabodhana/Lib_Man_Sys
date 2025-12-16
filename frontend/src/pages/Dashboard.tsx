import { useState } from "react";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AddBookSection from "./dashboard/AddBookSection";
import BooksSection from "./dashboard/BooksSection";
import AnalyticsSection from "./dashboard/AnalyticsSection";
import ActivitySection from "./dashboard/ActivitySection";

type Tab = "books" | "add" | "analytics" | "activity";

export default function Dashboard() {
  const [tab, setTab] = useState<Tab>("books");
  const [booksRefreshKey, setBooksRefreshKey] = useState(0);

  function onCreated() {
    // refresh the list after adding
    setBooksRefreshKey((k) => k + 1);
    setTab("books");
  }

  return (
    <div style={{ padding: 16, maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ display: "grid", gap: 14 }}>
        <Header />
        <Navbar />

        <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 14 }}>
          <Sidebar active={tab} onChange={setTab} />

          <main style={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 14, padding: 16 }}>
            {tab === "books" && <BooksSection key={booksRefreshKey} />}
            {tab === "add" && <AddBookSection onCreated={onCreated} />}
            {tab === "analytics" && <AnalyticsSection />}
            {tab === "activity" && <ActivitySection />}
          </main>
        </div>
      </div>
    </div>
  );
}
