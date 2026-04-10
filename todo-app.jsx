import { useState, useEffect } from "react";

const categories = [
  { id: "all", label: "الكل", color: "#e2c27d" },
  { id: "work", label: "عمل", color: "#7db8e2" },
  { id: "personal", label: "شخصي", color: "#e27d9a" },
  { id: "study", label: "دراسة", color: "#7de2b8" },
];

const priorityMap = {
  high: { label: "عالية", color: "#e25c5c" },
  medium: { label: "متوسطة", color: "#e2a55c" },
  low: { label: "منخفضة", color: "#7db8e2" },
};

const initialTasks = [
  { id: 1, text: "تعلم أساسيات React", done: false, category: "study", priority: "high" },
  { id: 2, text: "بناء مشروع تجريبي", done: false, category: "study", priority: "medium" },
  { id: 3, text: "قراءة كتاب البرمجة", done: true, category: "personal", priority: "low" },
];

export default function TodoApp() {
  const [tasks, setTasks] = useState(initialTasks);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("personal");
  const [priority, setPriority] = useState("medium");
  const [filter, setFilter] = useState("all");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: input.trim(), done: false, category, priority },
    ]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const filtered = filter === "all" ? tasks : tasks.filter((t) => t.category === filter);
  const done = tasks.filter((t) => t.done).length;
  const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  return (
    <div dir="rtl" style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)",
      fontFamily: "'Tajawal', 'Cairo', sans-serif",
      padding: "2rem 1rem",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; }
        .task-item { transition: all 0.3s ease; }
        .task-item:hover { background: rgba(255,255,255,0.06) !important; transform: translateX(-4px); }
        .btn { cursor: pointer; border: none; transition: all 0.2s ease; }
        .btn:hover { opacity: 0.85; transform: scale(0.97); }
        .filter-btn { cursor: pointer; transition: all 0.2s; border: none; }
        input:focus { outline: none; }
        .fade-in { opacity: 0; transform: translateY(20px); animation: fadeUp 0.6s forwards; }
        @keyframes fadeUp { to { opacity: 1; transform: translateY(0); } }
        .ring { stroke-dasharray: 220; stroke-dashoffset: ${220 - (220 * percent) / 100}; transition: stroke-dashoffset 1s ease; }
        select { appearance: none; cursor: pointer; }
      `}</style>

      <div style={{
        width: "100%", maxWidth: "520px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.7s ease",
      }}>

        {/* Header */}
        <div className="card fade-in" style={{
          padding: "1.8rem", marginBottom: "1.2rem", textAlign: "center",
          animationDelay: "0s", background: "rgba(226,194,125,0.07)",
          borderColor: "rgba(226,194,125,0.2)",
        }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem" }}>
            <div style={{ position: "relative", width: 80, height: 80 }}>
              <svg width="80" height="80" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="40" cy="40" r="35" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                <circle cx="40" cy="40" r="35" fill="none" stroke="#e2c27d" strokeWidth="6"
                  strokeLinecap="round" className="ring" />
              </svg>
              <div style={{
                position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ fontSize: "1.3rem", fontWeight: 800, color: "#e2c27d" }}>{percent}%</span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <h1 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#f0e6c8", letterSpacing: "-0.5px" }}>
                قائمة المهام
              </h1>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", marginTop: "0.2rem" }}>
                {done} من {tasks.length} مهمة مكتملة
              </p>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="card fade-in" style={{
          padding: "1.2rem", marginBottom: "1.2rem", animationDelay: "0.1s"
        }}>
          <div style={{ display: "flex", gap: "0.6rem", marginBottom: "0.8rem" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
              placeholder="أضف مهمة جديدة..."
              style={{
                flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px", padding: "0.75rem 1rem", color: "#f0e6c8",
                fontSize: "0.95rem", fontFamily: "inherit",
              }}
            />
            <button className="btn" onClick={addTask} style={{
              background: "linear-gradient(135deg, #e2c27d, #c9a85c)",
              color: "#1a1a2e", borderRadius: "12px", padding: "0.75rem 1.2rem",
              fontSize: "1.2rem", fontWeight: 700,
            }}>+</button>
          </div>
          <div style={{ display: "flex", gap: "0.6rem" }}>
            <select value={category} onChange={(e) => setCategory(e.target.value)} style={{
              flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "10px", padding: "0.5rem 0.8rem", color: "#f0e6c8",
              fontSize: "0.85rem", fontFamily: "inherit",
            }}>
              {categories.filter(c => c.id !== "all").map(c => (
                <option key={c.id} value={c.id} style={{ background: "#1a1a2e" }}>{c.label}</option>
              ))}
            </select>
            <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{
              flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "10px", padding: "0.5rem 0.8rem", color: "#f0e6c8",
              fontSize: "0.85rem", fontFamily: "inherit",
            }}>
              {Object.entries(priorityMap).map(([k, v]) => (
                <option key={k} value={k} style={{ background: "#1a1a2e" }}>أولوية {v.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Filters */}
        <div className="fade-in" style={{
          display: "flex", gap: "0.5rem", marginBottom: "1rem",
          overflowX: "auto", paddingBottom: "4px", animationDelay: "0.15s"
        }}>
          {categories.map((c) => (
            <button key={c.id} className="filter-btn" onClick={() => setFilter(c.id)} style={{
              padding: "0.4rem 1rem", borderRadius: "20px", fontSize: "0.82rem",
              fontFamily: "inherit", fontWeight: filter === c.id ? 700 : 400, whiteSpace: "nowrap",
              background: filter === c.id ? c.color : "rgba(255,255,255,0.05)",
              color: filter === c.id ? "#1a1a2e" : "rgba(255,255,255,0.5)",
              border: `1px solid ${filter === c.id ? c.color : "rgba(255,255,255,0.1)"}`,
            }}>{c.label}</button>
          ))}
        </div>

        {/* Tasks */}
        <div className="card fade-in" style={{ padding: "0.8rem", animationDelay: "0.2s" }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "rgba(255,255,255,0.25)", fontSize: "0.9rem" }}>
              لا توجد مهام بعد ✨
            </div>
          ) : (
            filtered.map((task, i) => {
              const cat = categories.find(c => c.id === task.category);
              const pri = priorityMap[task.priority];
              return (
                <div key={task.id} className="task-item" style={{
                  display: "flex", alignItems: "center", gap: "0.8rem",
                  padding: "0.85rem", borderRadius: "14px",
                  marginBottom: i < filtered.length - 1 ? "0.4rem" : 0,
                  background: "rgba(255,255,255,0.02)",
                  animation: `fadeUp 0.4s ease ${i * 0.05}s both`,
                }}>
                  {/* Checkbox */}
                  <button className="btn" onClick={() => toggleTask(task.id)} style={{
                    width: 26, height: 26, borderRadius: "8px", flexShrink: 0,
                    background: task.done ? "#e2c27d" : "transparent",
                    border: `2px solid ${task.done ? "#e2c27d" : "rgba(255,255,255,0.2)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#1a1a2e", fontSize: "0.85rem",
                  }}>{task.done ? "✓" : ""}</button>

                  {/* Text */}
                  <span style={{
                    flex: 1, fontSize: "0.95rem", fontWeight: 500,
                    color: task.done ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.85)",
                    textDecoration: task.done ? "line-through" : "none",
                    transition: "all 0.3s",
                  }}>{task.text}</span>

                  {/* Tags */}
                  <div style={{ display: "flex", gap: "0.3rem", flexShrink: 0 }}>
                    <span style={{
                      fontSize: "0.7rem", padding: "2px 8px", borderRadius: "20px",
                      background: `${cat?.color}22`, color: cat?.color, border: `1px solid ${cat?.color}44`,
                    }}>{cat?.label}</span>
                    <span style={{
                      fontSize: "0.7rem", padding: "2px 8px", borderRadius: "20px",
                      background: `${pri?.color}22`, color: pri?.color, border: `1px solid ${pri?.color}44`,
                    }}>{pri?.label}</span>
                  </div>

                  {/* Delete */}
                  <button className="btn" onClick={() => deleteTask(task.id)} style={{
                    width: 28, height: 28, borderRadius: "8px", flexShrink: 0,
                    background: "rgba(226,92,92,0.1)", color: "#e25c5c",
                    border: "1px solid rgba(226,92,92,0.2)", fontSize: "0.85rem",
                  }}>✕</button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {tasks.filter(t => t.done).length > 0 && (
          <div className="fade-in" style={{ textAlign: "center", marginTop: "1rem", animationDelay: "0.3s" }}>
            <button className="btn" onClick={() => setTasks(tasks.filter(t => !t.done))} style={{
              background: "rgba(226,92,92,0.1)", color: "rgba(226,92,92,0.7)",
              border: "1px solid rgba(226,92,92,0.2)", borderRadius: "10px",
              padding: "0.5rem 1.2rem", fontSize: "0.82rem", fontFamily: "inherit",
            }}>حذف المكتملة</button>
          </div>
        )}
      </div>
    </div>
  );
}
