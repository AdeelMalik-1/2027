import { useEffect, useState } from "react";
import Fireworks from "./Fireworks.jsx";

const {
  VITE_PASSWORD: PASSWORD = "2027",
  VITE_FROM: FROM = "Adeel Solangi",
  VITE_MESSAGE:
    MESSAGE = "May 2027 be a fresh chapter filled with hope, happiness, good health, personal growth, and unforgettable achievements. May your dreams turn into reality and every step lead you closer to success. Happy New Year!",
} = import.meta.env;

const COLORS = ["#ff3d81", "#ffd23f", "#3ddcff", "#7cff6b", "#b56cff"];
const confetti = Array.from({ length: 60 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  background: COLORS[i % 5],
  animationDelay: `${(i % 20) * 0.3}s`,
  animationDuration: `${4 + (i % 5)}s`,
}));

export default function App() {
  // If the password is empty, only the name is asked
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const [count, setCount] = useState(8);

  useEffect(() => {
    if (!open || count === 0) return;
    const t = setTimeout(() => setCount(count - 1), 1000);
    return () => clearTimeout(t);
  }, [open, count]);

  const submit = (e) => {
    e.preventDefault();
    if (name.trim() && (!PASSWORD || input.trim() === PASSWORD)) setOpen(true);
    else setError(true);
  };

  if (!open)
    return (
      <main>
        <form
          onSubmit={submit}
          className={error ? "card shake" : "card"}
          onAnimationEnd={() => setError(false)}
        >
          <div className="gift">🎁</div>
          <h1 className="title">New Year Gift</h1>
          <h2>You have a surprise waiting</h2>
          <p>Enter your details to unwrap your 2027 wish ✨</p>
          <p>Password is 2027✨</p>
          <input
            aria-label="Naam"
            placeholder="Enter your name"
            maxLength={30}
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {PASSWORD && (
            <input
              type="password"
              aria-label="Password"
              placeholder="password is 2027"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          )}
          <button>Open my surprise</button>
          <p role="alert">
            {PASSWORD && input && input.trim() !== PASSWORD
              ? "Please enter the correct password"
              : ""}
          </p>
        </form>
      </main>
    );

  if (count > 0)
    return (
      <main>
        <p>{name.trim()}, get ready!</p>
        <div key={count} className="count">
          {count}
        </div>
      </main>
    );

  return (
    <main>
      <Fireworks />
      {confetti.map((style, i) => (
        <i key={i} className="confetti" style={style} />
      ))}
      <div className="party">🎉 🥳 🎊</div>
      <h1>Happy New Year</h1>
      <div className="year">2027</div>
      <div className="name">{name.trim()}</div>
      <p className="msg">{MESSAGE}</p>
      {FROM && <p>With love from {FROM}</p>}
      <button onClick={() => setCount(8)}>Watch again</button>
    </main>
  );
}
