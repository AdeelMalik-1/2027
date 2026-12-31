import { useEffect, useRef } from "react";

export default function Fireworks() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d");
    let parts = [], frame = 0, id;
    const resize = () => { c.width = innerWidth; c.height = innerHeight; };
    const burst = (bx, by) => {
      const hue = Math.random() * 360;
      for (let i = 0; i < 70; i++) {
        const a = Math.random() * Math.PI * 2, s = Math.random() * 6 + 1;
        parts.push({ x: bx, y: by, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, hue: hue + Math.random() * 40 });
      }
    };
    const draw = () => {
      x.clearRect(0, 0, c.width, c.height);
      if (frame++ % 35 === 0) burst(Math.random() * c.width, Math.random() * c.height * 0.6);
      parts = parts.filter((p) => p.life > 0);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.07; p.life -= 0.012;
        x.fillStyle = `hsla(${p.hue},100%,62%,${Math.max(p.life, 0)})`;
        x.beginPath(); x.arc(p.x, p.y, 2.5, 0, 7); x.fill();
      }
      id = requestAnimationFrame(draw);
    };
    const tap = (e) => burst(e.clientX, e.clientY);
    resize(); draw();
    addEventListener("resize", resize);
    addEventListener("pointerdown", tap);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("resize", resize);
      removeEventListener("pointerdown", tap);
    };
  }, []);
  return <canvas ref={ref} className="sky" />;
}
