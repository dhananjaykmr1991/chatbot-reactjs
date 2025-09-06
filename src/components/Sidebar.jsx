export default function Sidebar({ threads, currentThread, onSelect, onNew }) {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Conversations</h2>
        <button style={styles.button} onClick={onNew}>
          +
        </button>
      </div>
      <div style={styles.threadList}>
        {threads.map((t) => {
          const isActive = t.thread_id === currentThread;
          console.log("Rendering thread:", t.thread_id, "isActive:", isActive,'currentThread:',currentThread);
          return (
            <div
              key={t.thread_id}
              onClick={() => onSelect(t.thread_id)}
              style={{
                ...styles.threadItem,
                backgroundColor: isActive
                  ? styles.threadItemActive.backgroundColor
                  : "",
                fontWeight: isActive ? "bold" : "normal",
              }}
              onMouseOver={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor =
                    styles.threadItemHover.backgroundColor;
                }
              }}
              onMouseOut={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = "";
                }
              }}
            >
              {t.thread_id.substring(0, 8)}...
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "16rem",
    backgroundColor: "#1f2937", // gray-900
    color: "white",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    padding: "1rem",
    borderBottom: "1px solid #374151",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { fontWeight: "bold" },
  button: {
    backgroundColor: "#16a34a",
    padding: "0.25rem 0.5rem",
    borderRadius: "0.25rem",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
  threadList: {
    flex: 1,
    overflowY: "auto",
  },
  threadItem: {
    padding: "0.75rem",
    cursor: "pointer",
    transition: "background-color 0.2s ease",
  },
  threadItemHover: {
    backgroundColor: "#374151", // gray-700
  },
  threadItemActive: {
    backgroundColor: "#16a34a", // green-600
  },
};
