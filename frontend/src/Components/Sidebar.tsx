type Props = {
  active: "books" | "add" | "analytics" | "activity";
  onChange: (v: Props["active"]) => void;
};

export default function Sidebar({ active, onChange }: Props) {
  const item = (key: Props["active"], label: string) => (
    <button
      onClick={() => onChange(key)}
      style={{
        textAlign: "left",
        width: "100%",
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #E5E7EB",
        background: active === key ? "#111827" : "white",
        color: active === key ? "white" : "#111827",
        cursor: "pointer",
        fontWeight: 600,
      }}
    >
      {label}
    </button>
  );

  return (
    <aside style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {item("books", "Books")}
      {item("add", "Add Book")}
      {item("analytics", "Analytics")}
      {item("activity", "Activity")}
    </aside>
  );
}
