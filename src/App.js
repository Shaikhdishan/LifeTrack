import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState([]);

  // Load saved habits from localStorage on first render
  useEffect(() => {
    const savedHabits = localStorage.getItem("lifetrack-habits");
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits));
    }
  }, []);

  // Save habits to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("lifetrack-habits", JSON.stringify(habits));
  }, [habits]);

  const handleAddHabit = (e) => {
    e.preventDefault();
    if (habit.trim() === "") return;

    setHabits([...habits, { name: habit, completed: false }]);
    setHabit("");
  };

  const toggleHabit = (index) => {
    const updatedHabits = habits.map((h, i) =>
      i === index ? { ...h, completed: !h.completed } : h
    );
    setHabits(updatedHabits);
  };

  const deleteHabit = (index) => {
    const updatedHabits = habits.filter((_, i) => i !== index);
    setHabits(updatedHabits);
  };

  return (
    <div className="App">
      <h1>LifeTrack</h1>
      <p>Your simple habit tracker</p>

      {/* Input form */}
      <form onSubmit={handleAddHabit}>
        <input
          type="text"
          value={habit}
          onChange={(e) => setHabit(e.target.value)}
          placeholder="Enter a habit"
        />
        <button type="submit">Add Habit</button>
      </form>

      {/* Habits list */}
      <ul>
        {habits.map((h, index) => (
          <li
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              cursor: "pointer",
              textDecoration: h.completed ? "line-through" : "none",
              color: h.completed ? "gray" : "black"
            }}
          >
            <span onClick={() => toggleHabit(index)}>{h.name}</span>
            <button
              onClick={() => deleteHabit(index)}
              style={{
                backgroundColor: "red",
                color: "white",
                border: "none",
                padding: "5px 8px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
