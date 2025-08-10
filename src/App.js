import { useState } from "react";
import "./App.css";

function App() {
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState([]);

  const handleAddHabit = (e) => {
    e.preventDefault();
    if (habit.trim() === "") return;

    // Store each habit as an object with name + completed flag
    setHabits([...habits, { name: habit, completed: false }]);
    setHabit("");
  };

  const toggleHabit = (index) => {
    const updatedHabits = habits.map((h, i) =>
      i === index ? { ...h, completed: !h.completed } : h
    );
    setHabits(updatedHabits);
  };

  return (
    <div className="App">
      <h1>LifeTrack</h1>
      <p>Your Simple Habit Tracker</p>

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
            onClick={() => toggleHabit(index)}
            style={{
              cursor: "pointer",
              textDecoration: h.completed ? "line-through" : "none",
              color: h.completed ? "gray" : "black"
            }}
          >
            {h.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
