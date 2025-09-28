// LinearSearchVisualizer.jsx
import React, { useEffect, useRef, useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function LinearSearchVisualizer() {
  const initialArr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
  const [arr] = useState(initialArr);
  const [target, setTarget] = useState(23);

  const [index, setIndex] = useState(-1);
  const [found, setFound] = useState(false);
  const [finished, setFinished] = useState(false);

  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1000);
  const [log, setLog] = useState([]);
  const stepCounterRef = useRef(0);
  const timerRef = useRef(null);
  const logContainerRef = useRef(null);

  useEffect(() => {
    resetInternal(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (finished) {
      setPlaying(false);
      return;
    }
    timerRef.current = setTimeout(() => {
      doStep();
    }, speed);

    return () => clearTimeout(timerRef.current);
  }, [playing, index, finished, speed]);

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
    const nextIndex = index + 1;
    if (nextIndex >= arr.length) {
      stepCounterRef.current += 1;
      pushLog({
        step: stepCounterRef.current,
        text: `Reached end of array → ❌ Target ${target} not found.`,
      });
      setFinished(true);
      setPlaying(false);
      return;
    }
    setIndex(nextIndex);
    stepCounterRef.current += 1;
    if (arr[nextIndex] === target) {
      pushLog({
        step: stepCounterRef.current,
        text: `Check index=${nextIndex}, arr[${nextIndex}]=${arr[nextIndex]} → ✅ equals target ${target}. Found.`,
      });
      setFound(true);
      setFinished(true);
      setPlaying(false);
    } else {
      pushLog({
        step: stepCounterRef.current,
        text: `Check index=${nextIndex}, arr[${nextIndex}]=${arr[nextIndex]} ≠ target ${target} → continue.`,
      });
    }
  }

  function handleNextStep() {
    setPlaying(false);
    doStep();
  }

  function resetInternal(autoPlay = true) {
    setIndex(-1);
    setFound(false);
    setFinished(false);
    stepCounterRef.current = 0;
    setLog([
      { step: 0, text: `Start: searching for ${target} in array.` },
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

  // code snippets
  const codes = {
    c: `#include <stdio.h>
int main() {
    int arr[] = {2,5,8,12,16,23,38,56,72,91};
    int n = 10, x = 23;
    for (int i=0;i<n;i++) {
        if (arr[i] == x) { printf("Found at %d\\n", i); return 0; }
    }
    printf("Not found\\n");
    return 0;
}`,
    cpp: `#include <iostream>
using namespace std;
int main() {
    int arr[] = {2,5,8,12,16,23,38,56,72,91};
    int n=10, x=23;
    for (int i=0;i<n;i++) {
        if (arr[i] == x) { cout << "Found at " << i << "\\n"; return 0; }
    }
    cout << "Not found\\n";
    return 0;
}`,
    java: `public class LinearSearch {
    public static void main(String[] args) {
        int arr[] = {2,5,8,12,16,23,38,56,72,91};
        int x = 23;
        for (int i=0;i<arr.length;i++) {
            if (arr[i] == x) { System.out.println("Found at " + i); return; }
        }
        System.out.println("Not found");
    }
}`,
    python: `arr = [2,5,8,12,16,23,38,56,72,91]
x = 23
for i in range(len(arr)):
    if arr[i] == x:
        print("Found at", i)
        break
else:
    print("Not found")`,
  };

  const [lang, setLang] = useState("c");

  // UI styles
  const styles = {
    container: {
      fontFamily: "Segoe UI, sans-serif",
      maxWidth: 1000,
      margin: "20px auto",
      padding: 20,
    },
    arrayRow: {
      display: "flex",
      gap: 10,
      justifyContent: "center",
      flexWrap: "wrap",
      marginTop: 20,
    },
    cell: {
      width: 60,
      height: 60,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 8,
      border: "2px solid #ddd",
      background: "#f3f4f6",
      fontWeight: 700,
      fontSize: 18,
      transition: "all 300ms ease",
    },
    logBox: {
      height: 220,
      overflow: "auto",
      padding: 12,
      background: "#111827",
      color: "#dbeafe",
      borderRadius: 8,
      marginTop: 14,
    },
    btn: {
      padding: "10px 16px",
      borderRadius: 6,
      border: "none",
      cursor: "pointer",
      fontWeight: 600,
      fontSize: 14,
    },
    infoCard: {
      background: "#f9fafb",
      padding: 18,
      borderRadius: 10,
      marginTop: 20,
      lineHeight: 1.6,
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    },
  };

  return (
    <><Navbar/>
    <div style={styles.container}>
      <h2 style={{ textAlign: "center", fontSize: 26 }}>🔎 Linear Search Visualization</h2>

      {/* Info */}
      <div style={styles.infoCard}>
        <h3>📖 About Linear Search</h3>
        <p>
          Linear Search is the simplest searching algorithm. It checks every element in the array one by one until the
          target element is found or the array ends.
        </p>
        <ul>
          <li><b>Best Case:</b> O(1) → Element is at the first position.</li>
          <li><b>Worst Case:</b> O(n) → Element is at the last position or not present.</li>
          <li><b>Average Case:</b> O(n/2) ≈ O(n)</li>
          <li><b>Space Complexity:</b> O(1) → Uses constant extra space.</li>
        </ul>
      </div>

      {/* Target input */}
      <p style={{ textAlign: "center", marginTop: 14 }}>
        🎯 Target:{" "}
        <input
          type="number"
          value={target}
          onChange={(e) => setTarget(Number(e.target.value))}
          style={{ width: 90, padding: 6, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <button onClick={() => resetInternal(true)} style={{ ...styles.btn, background: "#10b981", color: "white", marginLeft: 8 }}>
          Start
        </button>
      </p>

      {/* Array display */}
      <div style={styles.arrayRow}>
        {arr.map((val, i) => {
          const cellStyle = { ...styles.cell };
          if (i === index && found) {
            cellStyle.background = "#86efac";
            cellStyle.border = "2px solid #16a34a";
            cellStyle.transform = "scale(1.1)";
          } else if (i === index) {
            cellStyle.background = "#fde68a";
            cellStyle.border = "2px solid #f59e0b";
            cellStyle.transform = "scale(1.05)";
          }
          return (
            <div key={i} style={cellStyle}>
              {val}
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div style={{ textAlign: "center", marginTop: 16 }}>
        <button onClick={handlePausePlay} style={{ ...styles.btn, background: "#1f2937", color: "white", marginRight: 8 }}>
          {playing ? "⏸ Pause" : "▶ Play"}
        </button>
        <button onClick={handleNextStep} style={{ ...styles.btn, background: "#2563eb", color: "white", marginRight: 8 }}>
          ⏭ Next Step
        </button>
        <button onClick={handleReset} style={{ ...styles.btn, background: "#ef4444", color: "white" }}>
          ↺ Reset
        </button>
      </div>

      {/* Step logs */}
      <div style={styles.logBox} ref={logContainerRef}>
        {log.map((entry, idx) => (
          <div key={idx} style={{ marginBottom: 10 }}>
            <strong>Step {entry.step}:</strong> {entry.text}
          </div>
        ))}
      </div>

      {/* Code */}
      <div style={{ marginTop: 20 }}>
        <h3>📜 Code Implementation</h3>
        <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          {["c", "cpp", "java", "python"].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={{
                ...styles.btn,
                background: lang === l ? "#059669" : "#e5e7eb",
                color: lang === l ? "white" : "#111827",
              }}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <pre
          style={{
            background: "#0b1220",
            color: "#b7f5c4",
            padding: 14,
            borderRadius: 8,
            overflow: "auto",
            fontSize: 14,
          }}
        >
          <code>{codes[lang]}</code>
        </pre>
      </div>
    </div>
    <Footer/>
    </>
  );
}
