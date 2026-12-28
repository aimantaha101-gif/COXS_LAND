import { useEffect, useRef, useState } from 'react';
import { createGame, type GameInput } from './game';

const initialInput: GameInput = { x: 0, y: 0, run: false };

export default function App() {
  const gameHost = useRef<HTMLDivElement>(null);
  const input = useRef<GameInput>({ ...initialInput });
  const joystick = useRef<HTMLDivElement>(null);
  const [stick, setStick] = useState({ x: 0, y: 0 });
  const [running, setRunning] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!gameHost.current) return;
    const stop = createGame(gameHost.current, input);
    setReady(true);
    return () => stop();
  }, []);

  const moveStick = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!joystick.current) return;
    const rect = joystick.current.getBoundingClientRect();
    const radius = rect.width * 0.34;
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const length = Math.hypot(dx, dy) || 1;
    const scale = Math.min(1, radius / length);
    const x = dx * scale;
    const y = dy * scale;
    setStick({ x, y });
    input.current.x = x / radius;
    input.current.y = y / radius;
  };

  const releaseStick = () => {
    setStick({ x: 0, y: 0 });
    input.current.x = 0;
    input.current.y = 0;
  };

  const toggleRun = () => {
    setRunning(value => {
      input.current.run = !value;
      return !value;
    });
  };

  return (
    <main className="game-shell">
      <div className="game-world" ref={gameHost} />
      <div className="top-hud">
        <div className="brand"><span className="brand-mark">C</span><span>COX'S LAND</span></div>
        <div className="status"><i /> {ready ? 'ISLAND READY' : 'LOADING ISLAND'}</div>
      </div>
      <div className="location-card">
        <span className="eyebrow">SURVIVAL JOURNEY</span>
        <strong>THE LOST ISLAND</strong>
        <span className="subline">Explore • Survive • Build</span>
      </div>
      <div className="bottom-hud">
        <div className="control-hint">MOVE</div>
        <div
          className="joystick"
          ref={joystick}
          onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); moveStick(event); }}
          onPointerMove={event => { if (event.currentTarget.hasPointerCapture(event.pointerId)) moveStick(event); }}
          onPointerUp={releaseStick}
          onPointerCancel={releaseStick}
        >
          <div className="stick" style={{ transform: `translate(${stick.x}px, ${stick.y}px)` }} />
        </div>
        <button className={`run-button ${running ? 'active' : ''}`} onPointerDown={event => event.preventDefault()} onClick={toggleRun}>
          <span>⚡</span>{running ? 'WALK' : 'RUN'}
        </button>
      </div>
      <div className="right-note">Prototype 0.1 · Touch to move</div>
    </main>
  );
}