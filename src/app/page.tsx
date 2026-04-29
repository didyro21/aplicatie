"use client";

import { useState, useEffect, useRef, useCallback } from "react";


function DesktopIcon({ label, icon }: { label: string; icon: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "2px",
        cursor: "pointer",
        width: "64px",
      }}
    >
      <span style={{ fontSize: "28px" }}>{icon}</span>
      <span
        style={{
          color: "#ffffff",
          textShadow: "1px 1px #000000",
          fontSize: "10px",
          textAlign: "center",
          wordBreak: "break-word",
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function Home() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(15);
  const [seconds, setSeconds] = useState(0);
  const [timerState, setTimerState] = useState<TimerState>("idle");
  const [timeLeft, setTimeLeft] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [clock, setClock] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setMounted(true);
    setClock(new Date());
    const clockInterval = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(clockInterval);
  }, []);

  const clearTimerInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    const total = hours * 3600 + minutes * 60 + seconds;
    if (total <= 0) return;
    setTotalTime(total);
    setTimeLeft(total);
    setTimerState("running");

    clearTimerInterval();
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearTimerInterval();
          setTimerState("finished");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [hours, minutes, seconds, clearTimerInterval]);

  const pauseTimer = useCallback(() => {
    clearTimerInterval();
    setTimerState("paused");
  }, [clearTimerInterval]);

  const resumeTimer = useCallback(() => {
    setTimerState("running");
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearTimerInterval();
          setTimerState("finished");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [clearTimerInterval]);

  const resetTimer = useCallback(() => {
    clearTimerInterval();
    setTimerState("idle");
    setTimeLeft(0);
    setTotalTime(0);
  }, [clearTimerInterval]);

  const formatTime = (t: number) => {
    const h = Math.floor(t / 3600);
    const m = Math.floor((t % 3600) / 60);
    const s = t % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const progressPercent = totalTime > 0 ? ((totalTime - timeLeft) / totalTime) * 100 : 0;
  const isWarning = timerState === "running" && timeLeft <= 60 && timeLeft > 0;
  const isFinished = timerState === "finished";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#008080",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: "36px",
        gap: "16px",
      }}
    >
      {/* Desktop icons */}
      <div
        style={{
          position: "fixed",
          top: "16px",
          left: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        <DesktopIcon label="Timer" icon="⏱️" />
        <DesktopIcon label="Notepad" icon="📝" />
        <DesktopIcon label="Calculator" icon="🔢" />
      </div>

      {/* Main Timer Window */}
      <div className="win98-window" style={{ width: "420px" }}>
        {/* Title Bar */}
        <div
          className={`win98-titlebar ${timerState === "idle" ? "win98-titlebar-inactive" : ""}`}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <span>⏱️</span>
            <span>Countdown Timer</span>
          </div>
          <div style={{ display: "flex", gap: "2px" }}>
            <button className="win98-title-btn">_</button>
            <button className="win98-title-btn">□</button>
            <button
              className="win98-title-btn"
              onClick={resetTimer}
              style={{ fontWeight: "bold" }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Menu Bar */}
        <div
          style={{
            background: "#c0c0c0",
            padding: "2px 4px",
            borderBottom: "1px solid #808080",
            display: "flex",
            gap: "2px",
          }}
        >
          <span style={{ padding: "2px 6px" }}>Fișier</span>
          <span style={{ padding: "2px 6px" }}>Editare</span>
          <span style={{ padding: "2px 6px" }}>Vizualizare</span>
          <span style={{ padding: "2px 6px" }}>Ajutor</span>
        </div>

        {/* Window Content */}
        <div style={{ padding: "12px" }}>
          {/* Timer Display */}
          <div
            className="win98-sunken"
            style={{
              background: isFinished ? "#ff0000" : isWarning ? "#ffff00" : "#008000",
              padding: "12px",
              textAlign: "center",
              marginBottom: "12px",
            }}
          >
            <div
              style={{
                fontFamily: '"Courier New", monospace',
                fontSize: isFinished ? "28px" : "42px",
                fontWeight: "bold",
                color: isFinished ? "#ffffff" : isWarning ? "#000000" : "#ffffff",
                letterSpacing: "4px",
              }}
              className={isWarning ? "blink" : isFinished ? "blink" : ""}
            >
              {timerState === "idle"
                ? "00:00:00"
                : isFinished
                  ? "TIMPUL A EXPIRAT!"
                  : formatTime(timeLeft)}
            </div>
          </div>

          {/* Progress Bar */}
          {(timerState === "running" || timerState === "paused") && (
            <div style={{ marginBottom: "12px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "2px",
                }}
              >
                <span>Progres:</span>
                <span>{Math.round(progressPercent)}%</span>
              </div>
              <div className="win98-progress-track">
                <div
                  className={`win98-progress-bar ${isFinished ? "flash-red" : ""}`}
                  style={{
                    width: `${progressPercent}%`,
                    background:
                      isWarning || isFinished
                        ? undefined
                        : progressPercent > 75
                          ? "#008000"
                          : progressPercent > 50
                            ? "#808000"
                            : "#000080",
                  }}
                />
              </div>
            </div>
          )}

          {/* Time Input */}
          {timerState === "idle" && (
            <div style={{ marginBottom: "12px" }}>
              <div
                style={{
                  fontWeight: "bold",
                  marginBottom: "6px",
                  borderBottom: "1px solid #808080",
                  paddingBottom: "2px",
                }}
              >
                Setare durată 
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  justifyContent: "center",
                  padding: "8px 0",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <label>Ore</label>
                  <input
                    type="number"
                    className="win98-input"
                    style={{ width: "60px", textAlign: "center" }}
                    min={0}
                    max={23}
                    value={hours}
                    onChange={(e) => setHours(Math.max(0, Math.min(23, parseInt(e.target.value) || 0)))}
                  />
                </div>
                <span style={{ fontSize: "20px", fontWeight: "bold", paddingTop: "14px" }}>:</span>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <label>Minute</label>
                  <input
                    type="number"
                    className="win98-input"
                    style={{ width: "60px", textAlign: "center" }}
                    min={0}
                    max={59}
                    value={minutes}
                    onChange={(e) => setMinutes(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                  />
                </div>
                <span style={{ fontSize: "20px", fontWeight: "bold", paddingTop: "14px" }}>:</span>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <label>Secunde</label>
                  <input
                    type="number"
                    className="win98-input"
                    style={{ width: "60px", textAlign: "center" }}
                    min={0}
                    max={59}
                    value={seconds}
                    onChange={(e) => setSeconds(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                  />
                </div>
              </div>

              {/* Presets */}
              <div
                style={{
                  display: "flex",
                  gap: "4px",
                  justifyContent: "center",
                  marginTop: "6px",
                  flexWrap: "wrap",
                }}
              >
                <button className="win98-btn" onClick={() => { setHours(0); setMinutes(5); setSeconds(0); }} style={{ minWidth: "50px" }}>
                  5 min
                </button>
                <button className="win98-btn" onClick={() => { setHours(0); setMinutes(10); setSeconds(0); }} style={{ minWidth: "50px" }}>
                  10 min
                </button>
                <button className="win98-btn" onClick={() => { setHours(0); setMinutes(15); setSeconds(0); }} style={{ minWidth: "50px" }}>
                  15 min
                </button>
                <button className="win98-btn" onClick={() => { setHours(0); setMinutes(20); setSeconds(0); }} style={{ minWidth: "50px" }}>
                  20 min
                </button>
                <button className="win98-btn" onClick={() => { setHours(0); setMinutes(30); setSeconds(0); }} style={{ minWidth: "50px" }}>
                  30 min
                </button>
                <button className="win98-btn" onClick={() => { setHours(1); setMinutes(0); setSeconds(0); }} style={{ minWidth: "50px" }}>
                  1 oră
                </button>
              </div>
            </div>
          )}

          {/* Status */}
          <div
            className="win98-sunken"
            style={{
              background: "#c0c0c0",
              padding: "4px 8px",
              marginBottom: "12px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <span>
              {timerState === "idle"
                ? "Gata de start. Setați durata și apăsați Start."
                : timerState === "running"
                  ? isWarning
                    ? "ATENȚIE! Mai puțin de 1 minut!"
                    : "Cronometru activ..."
                  : timerState === "paused"
                    ? "Cronometru în pauză."
                    : "Timpul a expirat! Apăsați Reset."}
            </span>
          </div>

          {/* Control Buttons */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "8px",
              borderTop: "1px solid #808080",
              paddingTop: "8px",
            }}
          >
            {timerState === "idle" && (
              <button className="win98-btn" onClick={startTimer}>
                ▶ Start
              </button>
            )}
            {timerState === "running" && (
              <button className="win98-btn" onClick={pauseTimer}>
                ⏸ Pauză
              </button>
            )}
            {timerState === "paused" && (
              <button className="win98-btn" onClick={resumeTimer}>
                ▶ Continuă
              </button>
            )}
            {(timerState === "running" || timerState === "paused" || timerState === "finished") && (
              <button className="win98-btn" onClick={resetTimer}>
                ⏹ Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* About Window */}
      <div className="win98-window" style={{ width: "320px" }}>
        <div className="win98-titlebar win98-titlebar-inactive">
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <span>ℹ️</span>
            <span>Despre Countdown Timer</span>
          </div>
          <div style={{ display: "flex", gap: "2px" }}>
            <button className="win98-title-btn">_</button>
            <button className="win98-title-btn">□</button>
            <button className="win98-title-btn">✕</button>
          </div>
        </div>
        <div style={{ padding: "12px", textAlign: "center", background: "#ffffff" }}>
          <p style={{ fontWeight: "bold", marginBottom: "4px" }}>Countdown Timer v1.0</p>
          <p style={{ fontSize: "10px" }}>Contorizează timpul rămas</p>
          <p style={{ fontSize: "10px", marginTop: "4px" }}>© 2026</p>
          <div style={{ borderTop: "1px solid #808080", margin: "8px 0" }} />
          <button className="win98-btn" style={{ minWidth: "75px" }}>
            OK
          </button>
        </div>
      </div>

      {/* Taskbar */}
      <div className="win98-taskbar">
        <button className="win98-start-btn">
          <span style={{ fontSize: "14px" }}>🪟</span>
          <span>Start</span>
        </button>
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: "4px",
            marginLeft: "8px",
          }}
        >
          {timerState !== "idle" && (
            <div
              className="win98-raised"
              style={{
                padding: "2px 8px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "10px",
                background: "#c0c0c0",
              }}
            >
              ⏱️ {formatTime(timeLeft)}
            </div>
          )}
          <div
            className="win98-sunken"
            style={{
              padding: "2px 8px",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "10px",
              background: "#c0c0c0",
            }}
          >
            🔔
          </div>
          <div
            className="win98-sunken"
            style={{
              padding: "2px 8px",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "10px",
              background: "#c0c0c0",
            }}
          >
            {mounted && clock ? clock.toLocaleTimeString("ro-RO") : "--:--:--"}
          </div>
        </div>
      </div>
    </div>
  );
}
