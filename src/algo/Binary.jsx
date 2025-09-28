// BinarySearchVisualizer.jsx
import React, { useEffect, useRef, useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function BinarySearchVisualizer() {
  const initialArr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
  const [arr] = useState(initialArr);
  const [target, setTarget] = useState(23);

  const [low, setLow] = useState(0);
  const [high, setHigh] = useState(arr.length - 1);
  const [mid, setMid] = useState(null);
  const [found, setFound] = useState(false);
  const [finished, setFinished] = useState(false);

  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(800);
  const [log, setLog] = useState([]);
  const stepCounterRef = useRef(0);
  const timerRef = useRef(null);
  const logContainerRef = useRef(null);

  // initial start message
  useEffect(() => {
    resetInternal(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-step effect
  useEffect(() => {
    if (!playing) return;
    if (finished) {
      setPlaying(false);
      return;
    }

    if (low > high && !finished) {
      stepCounterRef.current += 1;
      pushLog({
        step: stepCounterRef.current,
        low,
        mid: null,
        high,
        text: `low (${low}) > high (${high}) — search space empty → target ${target} not found.`,
      });
      setFinished(true);
      setPlaying(false);
      return;
    }

    timerRef.current = setTimeout(() => {
      doStep();
    }, speed);

    return () => clearTimeout(timerRef.current);
  }, [playing, low, high, finished, speed]); // eslint-disable-line

  // auto-scroll log
  useEffect(() => {
    if (!logContainerRef.current) return;
    logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
  }, [log]);

  function pushLog(entry) {
    setLog((prev) => [...prev, entry]);
  }

  function doStep() {
    if (found || finished) {
      setFinished(true);
      setPlaying(false);
      return;
    }
    if (low > high) {
      stepCounterRef.current += 1;
      pushLog({
        step: stepCounterRef.current,
        low,
        mid: null,
        high,
        text: `low (${low}) > high (${high}) — target ${target} not found.`,
      });
      setFinished(true);
      setPlaying(false);
      return;
    }

    const m = Math.floor((low + high) / 2);
    setMid(m);
    const val = arr[m];
    stepCounterRef.current += 1;

    if (val === target) {
      pushLog({
        step: stepCounterRef.current,
        low,
        mid: m,
        high,
        text: `arr[mid] = ${val} equals target ${target} → FOUND at index ${m}.`,
      });
      setFound(true);
      setFinished(true);
      setPlaying(false);
      return;
    }

    if (val < target) {
      pushLog({
        step: stepCounterRef.current,
        low,
        mid: m,
        high,
        text: `arr[mid] = ${val} < ${target} → discard left half. Update low = mid + 1 = ${m + 1}.`,
      });
      setLow(m + 1);
    } else {
      pushLog({
        step: stepCounterRef.current,
        low,
        mid: m,
        high,
        text: `arr[mid] = ${val} > ${target} → discard right half. Update high = mid - 1 = ${m - 1}.`,
      });
      setHigh(m - 1);
    }
  }

  function handleNextStep() {
    setPlaying(false);
    doStep();
  }

  function resetInternal(autoPlay = true) {
    setLow(0);
    setHigh(arr.length - 1);
    setMid(null);
    setFound(false);
    setFinished(false);
    stepCounterRef.current = 0;
    setLog([
      {
        step: 0,
        low: 0,
        mid: null,
        high: arr.length - 1,
        text: `Start: searching for ${target} in sorted array (low=0, high=${arr.length - 1}).`,
      },
    ]);
    setPlaying(autoPlay);
  }

  function handleReset() {
    clearTimeout(timerRef.current);
    resetInternal(true);
  }

  function handlePausePlay() {
    setPlaying((p) => !p);
  }

  // Code snippets
  const codes = {
    c: `#include <stdio.h>
int main() {
    int arr[] = {2,5,8,12,16,23,38,56,72,91};
    int n = 10, x = 23;
    int low = 0, high = n-1, mid;
    while (low <= high) {
        mid = (low + high) / 2;
        if (arr[mid] == x) { printf("Found at %d\\n", mid); return 0; }
        else if (arr[mid] < x) low = mid + 1;
        else high = mid - 1;
    }
    printf("Not found\\n");
    return 0;
}`,
    cpp: `#include <iostream>
using namespace std;
int main() {
    int arr[] = {2,5,8,12,16,23,38,56,72,91};
    int n=10, x=23, low=0, high=n-1, mid;
    while (low <= high) {
        mid = (low + high) / 2;
        if (arr[mid] == x) { cout << "Found at " << mid << "\\n"; return 0; }
        else if (arr[mid] < x) low = mid + 1;
        else high = mid - 1;
    }
    cout << "Not found\\n";
    return 0;
}`,
    java: `public class BinarySearch {
    public static void main(String[] args) {
        int arr[] = {2,5,8,12,16,23,38,56,72,91};
        int x = 23, low = 0, high = arr.length - 1, mid;
        while (low <= high) {
            mid = (low + high) / 2;
            if (arr[mid] == x) { System.out.println("Found at " + mid); return; }
            else if (arr[mid] < x) low = mid + 1;
            else high = mid - 1;
        }
        System.out.println("Not found");
    }
}`,
    python: `arr = [2,5,8,12,16,23,38,56,72,91]
x = 23
low, high = 0, len(arr) - 1
while low <= high:
    mid = (low + high) // 2
    if arr[mid] == x:
        print("Found at", mid)
        break
    elif arr[mid] < x:
        low = mid + 1
    else:
        high = mid - 1
else:
    print("Not found")`,
  };

  const [lang, setLang] = useState("c");

  const labelsForIndex = (i) => {
    const labels = [];
    if (i === low && i === mid && i === high) labels.push("low, mid, high");
    else {
      if (i === low) labels.push("low");
      if (i === mid) labels.push("mid");
      if (i === high) labels.push("high");
    }
    return labels.join(", ");
  };

  const styles = {
    container: { fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system", maxWidth: 980, margin: "20px auto", padding: 18 },
    arrayRow: { display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" },
    cell: {
      width: 64,
      height: 64,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 8,
      border: "2px solid #ddd",
      background: "#f7f7f8",
      fontWeight: 700,
      fontSize: 18,
      boxShadow: "0 2px 6px rgba(12,12,12,0.06)",
      transition: "all 240ms ease",
      minWidth: 64,
    },
    controls: { display: "flex", gap: 8, justifyContent: "center", marginTop: 12, flexWrap: "wrap" },
    btn: { padding: "10px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 600 },
    logBox: { height: 220, overflow: "auto", padding: 12, background: "#0b1020", color: "#dbeafe", borderRadius: 8, marginTop: 14 },
    codeBlock: { background: "#0b1220", color: "#b7f5c4", padding: 12, borderRadius: 8, overflow: "auto", marginTop: 8 },
    smallLabel: { marginTop: 6, fontSize: 12, color: "#333", minHeight: 18 },
    infoCard: { background: "#f9fafb", padding: 16, borderRadius: 10, marginBottom: 18, lineHeight: 1.6, boxShadow: "0 2px 6px rgba(0,0,0,0.08)" },
  };

  return (
    <><Navbar/>
    <div style={styles.container}>
      <h2 style={{ textAlign: "center", marginBottom: 6 }}>🔍 Binary Search — Auto Visualization</h2>

      {/* Info Card */}
      <div style={styles.infoCard}>
        <h3>📖 About Binary Search</h3>
        <p>
          Binary Search is an efficient algorithm for finding a target element in a <b>sorted array</b>. 
          It repeatedly divides the search interval in half: compare the middle element with the target 
          and eliminate half of the array each step.
        </p>
        <ul>
          <li><b>Best Case:</b> O(1) → Target is at the middle.</li>
          <li><b>Average Case:</b> O(log n)</li>
          <li><b>Worst Case:</b> O(log n) → Keep halving until one element left.</li>
          <li><b>Space Complexity:</b> O(1) (iterative) / O(log n) (recursive stack)</li>
        </ul>
      </div>

      {/* Target input */}
      <p style={{ textAlign: "center", marginTop: 0, color: "#444" }}>
        Target:{" "}
        <input
          type="number"
          value={target}
          onChange={(e) => setTarget(Number(e.target.value))}
          style={{ width: 86, padding: "6px 8px", borderRadius: 6, border: "1px solid #ccc" }}
        />
        <button
          onClick={() => {
            clearTimeout(timerRef.current);
            resetInternal(true);
          }}
          style={{ marginLeft: 8, ...styles.btn, background: "#10b981", color: "white" }}
        >
          Start for target
        </button>
      </p>

      {/* Array display */}
      <div style={styles.arrayRow}>
        {arr.map((val, i) => {
          const cellStyle = { ...styles.cell };
          if (i === mid && found) {
            cellStyle.background = "#86efac";
            cellStyle.border = "2px solid #16a34a";
          } else if (i === mid) {
            cellStyle.background = "#fde68a";
            cellStyle.border = "2px solid #f59e0b";
          } else if (i === low) {
            cellStyle.border = "3px solid #3b82f6";
          } else if (i === high) {
            cellStyle.border = "3px solid #ef4444";
          }
          return (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={cellStyle}>{val}</div>
              <div style={styles.smallLabel}>{labelsForIndex(i)}</div>
            </div>
          );
        })}
      </div>

      {/* Status */}
      <div style={{ textAlign: "center", marginTop: 12 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: found ? "#065f46" : "#1f2937" }}>
          {found
            ? `✅ Found ${target} at index ${mid}`
            : finished
            ? `🔎 Not found`
            : `Searching... (low = ${low}, high = ${high}, mid = ${mid ?? "-"})`}
        </div>
      </div>

      {/* Controls */}
      <div style={styles.controls}>
        <button onClick={handlePausePlay} style={{ ...styles.btn, background: "#1f2937", color: "white" }}>
          {playing ? "⏸ Pause" : "▶ Play"}
        </button>

        <button onClick={handleNextStep} style={{ ...styles.btn, background: "#2563eb", color: "white" }}>
          ⏭ Next Step
        </button>

        <button onClick={handleReset} style={{ ...styles.btn, background: "#ef4444", color: "white" }}>
          ↺ Reset & Auto-run
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: 6 }}>
          <label style={{ fontSize: 13 }}>Speed</label>
          <input
            type="range"
            min={200}
            max={1800}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
          <span style={{ width: 56, textAlign: "right", fontSize: 13 }}>{speed} ms</span>
        </div>
      </div>

      {/* Logs */}
      <div style={{ marginTop: 16 }}>
        <h3 style={{ margin: "6px 0" }}>🧾 Step-by-step reasoning</h3>
        <div ref={logContainerRef} style={styles.logBox}>
          {log.length === 0 && <div style={{ color: "#9ca3af" }}>No steps yet.</div>}
          {log.map((entry, idx) => (
            <div
              key={idx}
              style={{
                padding: "8px 10px",
                borderRadius: 8,
                marginBottom: 8,
                background: idx === log.length - 1 ? "rgba(255,255,255,0.04)" : "transparent",
                border: idx === log.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
              }}
            >
              <div style={{ fontSize: 13, color: "#a7f3d0" }}>Step {entry.step}</div>
              <div style={{ fontSize: 14, color: "#e6eef8", marginTop: 4 }}>{entry.text}</div>
              <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 6 }}>
                low = {entry.low} &nbsp;&nbsp; mid = {entry.mid ?? "-"} &nbsp;&nbsp; high = {entry.high}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Code area */}
      <div style={{ marginTop: 16 }}>
        <h3 style={{ margin: "6px 0" }}>📜 Code (C / C++ / Java / Python)</h3>
        <div style={{ display: "flex", gap: 8 }}>
          {["c", "cpp", "java", "python"].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={{
                ...styles.btn,
                background: lang === l ? "#059669" : "#e5e7eb",
                color: lang === l ? "white" : "#111827",
                fontSize: 13,
              }}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <pre style={styles.codeBlock}>
          <code>{codes[lang]}</code>
        </pre>
      </div>
    </div>
    <Footer/>
    </>
  );
}
