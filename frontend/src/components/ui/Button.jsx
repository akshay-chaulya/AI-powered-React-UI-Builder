export function Button({ label }) {
  return (
    <button
      style={{
        padding: "10px 16px",
        backgroundColor: "#2563eb",
        color: "white",
        borderRadius: "6px",
        border: "none",
      }}
    >
      {label}
    </button>
  );
}
