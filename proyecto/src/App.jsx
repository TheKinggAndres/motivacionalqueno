import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState("");

  const motivationalMessages = [
    "¡Genial! Vas por buen camino 🚀",
    "¡Excelente! Una menos 💪",
    "¡Eres imparable! 🌟",
    "¡Sigue así, lo estás haciendo increíble! 🎯",
    "¡Cada paso cuenta! 👏"
  ];

  const handleAddTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, task]);
    setTask("");
    const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
    setMessage(randomMessage);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAddTask();
  };

  const handleDeleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Notas Motivacionales</h1>

      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Escribe tu nota..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={handleKeyPress}
          style={styles.input}
        />
        <button onClick={handleAddTask} style={styles.button}>Agregar</button>
      </div>

      {message && <p style={styles.message}>{message}</p>}

      <ul style={styles.list}>
        {tasks.map((t, i) => (
          <li key={i} style={styles.listItem}>
            {t}
            <button onClick={() => handleDeleteTask(i)} style={styles.deleteButton}>✕</button>
          </li>
        ))}
      </ul>

      <style>
        {`
          @media (max-width: 600px) {
            div {
              padding: 15px !important;
            }
            input {
              width: 100% !important;
              margin-bottom: 10px;
            }
            button {
              width: 100% !important;
            }
            ul {
              padding-left: 0 !important;
            }
            li {
              font-size: 16px;
            }
            h1 {
              font-size: 1.5rem !important;
            }
          }
        `}
      </style>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "20px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f0f4f8",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    color: "#333",
  },
  title: {
    color: "#222",
    fontSize: "2rem",
    marginBottom: "20px",
  },
  inputContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: "20px",
    gap: "10px",
    flexWrap: "wrap",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    flex: "1 1 200px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#4caf50",
    color: "#fff",
    cursor: "pointer",
    minWidth: "100px",
  },
  message: {
    color: "#ff5722",
    fontWeight: "bold",
    marginBottom: "20px",
    fontSize: "1.1rem",
  },
  list: {
    listStyle: "none",
    paddingLeft: "0",
    textAlign: "center",
  },
  listItem: {
    backgroundColor: "#fff",
    color: "#333",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    wordBreak: "break-word",
  },
  deleteButton: {
    background: "none",
    border: "none",
    color: "#ff1744",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default App;
