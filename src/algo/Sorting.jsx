// SortingVisualizer.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"
/*
 SortingVisualizer.jsx
 - Visualizes Bubble, Selection, Insertion, Merge, Quick sorts.
 - Uses generator functions to yield atomic steps (compare, swap, overwrite, markSorted).
 - Supports Play / Pause / Step / Reset, Speed control, array size control.
 - Shows theory, live reasoning log, and C++/Java/Python code snippets for each algorithm.
 - Requires: framer-motion (npm i framer-motion)
*/

export default function Sorting() {
  // UI / state
  const [arr, setArr] = useState(() => generateArray(14));
  const [size, setSize] = useState(14);
  const [algorithm, setAlgorithm] = useState("bubble"); // bubble, selection, insertion, merge, quick
  const [status, setStatus] = useState("idle"); // idle|running|paused|done
  const [speed, setSpeed] = useState(300); // ms
  const [log, setLog] = useState([]);
  const [trace, setTrace] = useState([]);
  const [genState, setGenState] = useState(null); // generator instance
  const [highlight, setHighlight] = useState({}); // {compare: [i,j], swap: [i,j], overwrite:[i, value], pivot: idx, sorted: Set}
  const [langTab, setLangTab] = useState("cpp"); // code language for snippets
  const timerRef = useRef(null);
  const stepCountRef = useRef(0);

  useEffect(() => {
    // insert base CSS once
    if (!document.getElementById("sv-styles")) {
      const style = document.createElement("style");
      style.id = "sv-styles";
      style.innerHTML = styles;
      document.head.appendChild(style);
    }
  }, []);

  useEffect(() => {
    resetAll();
    // eslint-disable-next-line
  }, [size]);

  useEffect(() => {
    // when algorithm changes, reset
    resetAll();
    // eslint-disable-next-line
  }, [algorithm]);

  useEffect(() => {
    if (status === "running" && genState) scheduleStep();
    return () => clearTimeout(timerRef.current);
    // eslint-disable-next-line
  }, [status, speed, genState]);

  // Utility: create generator and reset
  function prepareGenerator() {
    const copy = arr.slice();
    let gen;
    switch (algorithm) {
      case "bubble":
        gen = bubbleSortGen(copy);
        break;
      case "selection":
        gen = selectionSortGen(copy);
        break;
      case "insertion":
        gen = insertionSortGen(copy);
        break;
      case "merge":
        gen = mergeSortGen(copy);
        break;
      case "quick":
        gen = quickSortGen(copy);
        break;
      default:
        gen = bubbleSortGen(copy);
    }
    setGenState({ gen, array: copy });
    stepCountRef.current = 0;
    setLog([]);
    setTrace([]);
    setHighlight({});
  }

  function resetAll() {
    setArr(generateArray(size));
    setStatus("idle");
    setLog([]);
    setTrace([]);
    setGenState(null);
    setHighlight({});
    stepCountRef.current = 0;
    clearTimeout(timerRef.current);
  }

  function generateNew() {
    setArr(generateArray(size));
    setStatus("idle");
    setGenState(null);
    setLog([]);
    setTrace([]);
    setHighlight({});
    stepCountRef.current = 0;
    clearTimeout(timerRef.current);
  }

  function playPause() {
    if (!genState) {
      prepareGenerator();
      setStatus("running");
      return;
    }
    if (status === "running") {
      setStatus("paused");
      clearTimeout(timerRef.current);
    } else {
      if (status === "done") {
        prepareGenerator();
      }
      setStatus("running");
    }
  }

  function scheduleStep() {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      stepOnce();
    }, speed);
  }

  function stepOnce() {
    if (!genState) {
      prepareGenerator();
    }
    if (!genState) return;
    const { gen } = genState;
    const res = gen.next();
    if (res.done) {
      // finished
      setStatus("done");
      setHighlight((h) => ({ ...h, sortedAll: true }));
      appendLog(`✅ ${algoName(algorithm)} finished in ${stepCountRef.current} steps.`);
      setTrace((t) => [...t, { type: "done", steps: stepCountRef.current }]);
      setGenState(null);
      return;
    }
    stepCountRef.current += 1;
    const action = res.value;
    handleAction(action);
    // auto schedule next if running
    if (status === "running") scheduleStep();
  }

  function handleAction(action) {
    /*
     action = { type: 'compare'|'swap'|'overwrite'|'markSorted'|'pivot'|'setArray', payload: ... }
    */
    switch (action.type) {
      case "compare": {
        const [i, j] = action.payload;
        setHighlight({ compare: [i, j], pivot: null, overwrite: null, swap: null });
        appendLog(`Compare indices ${i} and ${j} (values ${arr[i] ?? "?"}, ${arr[j] ?? "?"})`);
        setTrace((t) => [...t, { step: stepCountRef.current, type: "compare", i, j }]);
        break;
      }
      case "swap": {
        const [i, j] = action.payload;
        setArr((prev) => {
          const copy = prev.slice();
          const tmp = copy[i];
          copy[i] = copy[j];
          copy[j] = tmp;
          return copy;
        });
        setHighlight({ swap: [i, j], compare: null, pivot: null, overwrite: null });
        appendLog(`Swap indices ${i} and ${j}`);
        setTrace((t) => [...t, { step: stepCountRef.current, type: "swap", i, j }]);
        break;
      }
      case "overwrite": {
        const { index: i, value } = action.payload;
        setArr((prev) => {
          const copy = prev.slice();
          copy[i] = value;
          return copy;
        });
        setHighlight({ overwrite: [i, value], compare: null, pivot: null, swap: null });
        appendLog(`Set index ${i} = ${value}`);
        setTrace((t) => [...t, { step: stepCountRef.current, type: "overwrite", i, value }]);
        break;
      }
      case "pivot": {
        const p = action.payload;
        setHighlight((h) => ({ ...h, pivot: p, compare: null, swap: null, overwrite: null }));
        appendLog(`Pivot chosen at index ${p}`);
        setTrace((t) => [...t, { step: stepCountRef.current, type: "pivot", p }]);
        break;
      }
      case "markSorted": {
        const idx = action.payload;
        setHighlight((h) => {
          const sorted = new Set(h.sorted || []);
          sorted.add(idx);
          return { ...h, sorted };
        });
        appendLog(`Index ${idx} marked sorted.`);
        setTrace((t) => [...t, { step: stepCountRef.current, type: "sorted", idx }]);
        break;
      }
      case "markRange": {
        // for merge: highlight range [l..r]
        setHighlight((h) => ({ ...h, range: action.payload }));
        appendLog(`Processing range [${action.payload[0]}..${action.payload[1]}]`);
        setTrace((t) => [...t, { step: stepCountRef.current, type: "range", range: action.payload }]);
        break;
      }
      default:
        break;
    }
  }

  function appendLog(text) {
    setLog((l) => [...l, `Step ${stepCountRef.current}: ${text}`]);
  }

  // UI handlers
  function handleSizeChange(e) {
    const v = Number(e.target.value);
    if (!Number.isFinite(v) || v < 3 || v > 60) return;
    setSize(v);
    setArr(generateArray(v));
    resetAll();
  }

  function handleSpeedChange(e) {
    setSpeed(Number(e.target.value));
  }

  // Render helpers
  const maxVal = Math.max(...arr, 1);
  const sortedAll = highlight.sortedAll;

  return (
    <div className="sv-root">
      <div className="sv-header">
        <div className="sv-brand">
          <div className="sv-logo">🧩</div>
          <div>
            <div className="sv-title">Sorting Algorithms Visualizer</div>
            <div className="sv-sub">Bubble • Selection • Insertion • Merge • Quick</div>
          </div>
        </div>

        <div className="sv-controls">
          <label className="sv-select">
            Algorithm
            <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)}>
              <option value="bubble">Bubble Sort</option>
              <option value="selection">Selection Sort</option>
              <option value="insertion">Insertion Sort</option>
              <option value="merge">Merge Sort</option>
              <option value="quick">Quick Sort</option>
            </select>
          </label>

          <label className="sv-input">
            Size
            <input type="number" min={3} max={60} value={size} onChange={handleSizeChange} />
          </label>

          <label className="sv-input">
            Speed
            <input type="range" min={50} max={1200} step={10} value={speed} onChange={handleSpeedChange} />
            <span className="sv-small">{speed} ms</span>
          </label>

          <button className="sv-btn" onClick={generateNew}>New Array</button>
          <button className="sv-btn primary" onClick={playPause}>{status === "running" ? "Pause" : "Play"}</button>
          <button className="sv-btn" onClick={() => { stepOnce(); setStatus("paused"); }}>Step</button>
          <button className="sv-btn danger" onClick={resetAll}>Reset</button>
        </div>
      </div>

      <div className="sv-content">
        <div className="sv-left">
          <div className="sv-card sv-theory">
            <h3>{algoName(algorithm)}</h3>
            <p className="muted">{algoShort(algorithm)}</p>
            <div className="sv-steps">
              <strong>Algorithm steps (summary):</strong>
              <ol>
                {algoSteps(algorithm).map((s, i) => <li key={i}>{s}</li>)}
              </ol>
              <p className="small muted">Time: {algoComplexity(algorithm)}</p>
            </div>
          </div>

          <div className="sv-card sv-visual">
            <div className="bars" role="img" aria-label="array bars">
              {arr.map((v, i) => {
                const height = Math.max(8, Math.round((v / maxVal) * 260));
                const isCompare = highlight.compare && (highlight.compare[0] === i || highlight.compare[1] === i);
                const isSwap = highlight.swap && (highlight.swap[0] === i || highlight.swap[1] === i);
                const isOverwrite = highlight.overwrite && highlight.overwrite[0] === i;
                const isPivot = highlight.pivot === i;
                const isRange = highlight.range && i >= highlight.range[0] && i <= highlight.range[1];
                const isSorted = highlight.sorted && highlight.sorted.has(i);
                const cls = isSwap ? "bar-swap" : isCompare ? "bar-compare" : isOverwrite ? "bar-overwrite" : isPivot ? "bar-pivot" : isRange ? "bar-range" : isSorted ? "bar-sorted" : "bar-normal";
                return (
                  <motion.div key={i} layout transition={{ type: "spring", stiffness: 300, damping: 25 }} className={`bar ${cls}`}>
                    <motion.div className="bar-inner" animate={{ height }} />
                    <div className="bar-meta">
                      <div className="val">{v}</div>
                      <div className="idx">{i}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <div className="sv-info">
              <div><strong>Status:</strong> {status === "idle" ? "Idle" : status === "running" ? "Running..." : status === "paused" ? "Paused" : status === "done" ? "Done" : status}</div>
              <div><strong>Steps:</strong> {stepCountRef.current}</div>
            </div>
          </div>
        </div>

        <div className="sv-right">
          <div className="sv-card sv-log">
            <div className="sv-log-head">
              <h4>Reasoning / Step Log</h4>
              <div>
                <button className="tiny" onClick={() => { setLog([]); setTrace([]); }}>Clear</button>
                <button className="tiny" onClick={() => navigator.clipboard?.writeText(log.join("\n"))}>Copy</button>
              </div>
            </div>
            <div className="sv-log-body">
              {log.length === 0 ? <div className="muted">No steps yet — press Play or Step</div> :
                log.slice().reverse().map((l, i) => <div key={i} className="log-entry">{l}</div>)
              }
            </div>
          </div>

          <div className="sv-card sv-trace">
            <h4>Trace / History</h4>
            <div className="trace-body">
              {trace.length === 0 ? <div className="muted">No trace yet</div> :
                <table className="trace-table">
                  <thead><tr><th>Step</th><th>Type</th><th>Data</th></tr></thead>
                  <tbody>
                    {trace.slice().reverse().map((t, i) => (
                      <tr key={i}>
                        <td>{t.step ?? "-"}</td>
                        <td>{t.type}</td>
                        <td>{t.type === "compare" ? `${t.i},${t.j}` : t.type === "swap" ? `${t.i}<->${t.j}` : JSON.stringify(t)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              }
            </div>
          </div>

          <div className="sv-card sv-code">
            <div className="code-head">
              <h4>Code Snippets</h4>
              <div className="lang-tabs">
                <button className={langTab === "cpp" ? "active" : ""} onClick={() => setLangTab("cpp")}>C++</button>
                <button className={langTab === "java" ? "active" : ""} onClick={() => setLangTab("java")}>Java</button>
                <button className={langTab === "py" ? "active" : ""} onClick={() => setLangTab("py")}>Python</button>
              </div>
            </div>
            <pre className="code-block">
{programSnippets(algorithm, langTab)}
            </pre>
          </div>
        </div>
      </div>

      <footer className="sv-footer">
        <div>Made for learning • Shows internal reasoning steps for each algorithm</div>
        <div className="muted small">Tip: Use Step to step slowly and watch the reasoning log entries.</div>
      </footer>
    </div>
  );
}

/* ---------------------------
   Generator implementations
   Each generator yields actions to be interpreted by the UI.
   Actions:
    - {type:'compare', payload:[i,j]}
    - {type:'swap', payload:[i,j]}
    - {type:'overwrite', payload:{index, value}}
    - {type:'pivot', payload: idx}
    - {type:'markSorted', payload: idx}
    - {type:'markRange', payload: [l,r]}
----------------------------*/

// bubble sort generator
function* bubbleSortGen(a) {
  const n = a.length;
  for (let pass = 0; pass < n - 1; pass++) {
    let swapped = false;
    for (let i = 0; i < n - pass - 1; i++) {
      yield { type: "compare", payload: [i, i + 1] };
      if (a[i] > a[i + 1]) {
        // swap in the generator's local array to keep comparisons correct
        const tmp = a[i];
        a[i] = a[i + 1];
        a[i + 1] = tmp;
        swapped = true;
        yield { type: "swap", payload: [i, i + 1] };
      }
    }
    yield { type: "markSorted", payload: n - pass - 1 };
    if (!swapped) break;
  }
  for (let i = 0; i < a.length; i++) {
    yield { type: "markSorted", payload: i };
  }
  return;
}

// selection sort generator
function* selectionSortGen(a) {
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      yield { type: "compare", payload: [minIdx, j] };
      if (a[j] < a[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      const tmp = a[i]; a[i] = a[minIdx]; a[minIdx] = tmp;
      yield { type: "swap", payload: [i, minIdx] };
    }
    yield { type: "markSorted", payload: i };
  }
  for (let i = 0; i < n; i++) yield { type: "markSorted", payload: i };
  return;
}

// insertion sort generator
function* insertionSortGen(a) {
  const n = a.length;
  for (let i = 1; i < n; i++) {
    let key = a[i];
    let j = i - 1;
    yield { type: "compare", payload: [j, i] };
    while (j >= 0 && a[j] > key) {
      yield { type: "compare", payload: [j, i] };
      a[j + 1] = a[j];
      yield { type: "overwrite", payload: { index: j + 1, value: a[j + 1] } };
      j = j - 1;
    }
    a[j + 1] = key;
    yield { type: "overwrite", payload: { index: j + 1, value: key } };
    yield { type: "markSorted", payload: i };
  }
  for (let i = 0; i < n; i++) yield { type: "markSorted", payload: i };
  return;
}

// merge sort generator (top-down)
function* mergeSortGen(a) {
  const n = a.length;
  const aux = a.slice();

  function* merge(l, m, r) {
    yield { type: "markRange", payload: [l, r] };
    let i = l, j = m + 1, k = l;
    while (i <= m && j <= r) {
      yield { type: "compare", payload: [i, j] };
      if (aux[i] <= aux[j]) {
        a[k] = aux[i];
        yield { type: "overwrite", payload: { index: k, value: aux[i] } };
        i++; k++;
      } else {
        a[k] = aux[j];
        yield { type: "overwrite", payload: { index: k, value: aux[j] } };
        j++; k++;
      }
    }
    while (i <= m) {
      a[k] = aux[i];
      yield { type: "overwrite", payload: { index: k, value: aux[i] } };
      i++; k++;
    }
    while (j <= r) {
      a[k] = aux[j];
      yield { type: "overwrite", payload: { index: k, value: aux[j] } };
      j++; k++;
    }
    // copy back to aux
    for (let x = l; x <= r; x++) aux[x] = a[x];
  }

  function* sort(l, r) {
    if (l >= r) {
      yield { type: "markSorted", payload: l };
      return;
    }
    const m = Math.floor((l + r) / 2);
    yield* sort(l, m);
    yield* sort(m + 1, r);
    yield* merge(l, m, r);
    for (let x = l; x <= r; x++) yield { type: "markSorted", payload: x };
  }

  yield* sort(0, n - 1);
  return;
}

// quick sort generator
function* quickSortGen(a) {
  const n = a.length;

  function* partition(l, r) {
    const pivot = a[r];
    yield { type: "pivot", payload: r };
    let i = l - 1;
    for (let j = l; j < r; j++) {
      yield { type: "compare", payload: [j, r] };
      if (a[j] < pivot) {
        i++;
        const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
        yield { type: "swap", payload: [i, j] };
      }
    }
    const tmp = a[i + 1]; a[i + 1] = a[r]; a[r] = tmp;
    yield { type: "swap", payload: [i + 1, r] };
    yield { type: "markSorted", payload: i + 1 };
    return i + 1;
  }

  function* qsort(l, r) {
    if (l >= r) {
      if (l === r) yield { type: "markSorted", payload: l };
      return;
    }
    const pi = yield* partition(l, r);
    yield* qsort(l, pi - 1);
    yield* qsort(pi + 1, r);
  }

  yield* qsort(0, n - 1);
  return;
}

/* ---------------------------
   Helpers & utilities
----------------------------*/

function generateArray(n = 14) {
  // generate varied numbers
  const arr = Array.from({ length: n }, () => 10 + Math.floor(Math.random() * 190));
  return arr;
}

function algoName(key) {
  return {
    bubble: "Bubble Sort",
    selection: "Selection Sort",
    insertion: "Insertion Sort",
    merge: "Merge Sort",
    quick: "Quick Sort",
  }[key];
}

function algoShort(key) {
  return {
    bubble: "Repeatedly swap adjacent elements if they are in wrong order.",
    selection: "Select the minimum each pass and place it at the front.",
    insertion: "Insert each element in the sorted left portion at correct position.",
    merge: "Divide and conquer: sort halves then merge.",
    quick: "Divide and conquer: partition around pivot, recursively sort subarrays.",
  }[key];
}

function algoSteps(key) {
  return {
    bubble: ["Compare adjacent elements", "Swap if out of order", "Largest element bubbles to end each pass"],
    selection: ["Find minimum in unsorted portion", "Swap to front", "Repeat for next position"],
    insertion: ["Take next element", "Shift larger elements right", "Insert element at correct spot"],
    merge: ["Divide array into halves", "Recursively sort halves", "Merge sorted halves"],
    quick: ["Choose pivot", "Partition elements around pivot", "Recursively sort partitions"],
  }[key];
}

function algoComplexity(key) {
  return {
    bubble: "O(n²) worst/average, O(n) best (already sorted)",
    selection: "O(n²) worst/average/best",
    insertion: "O(n²) worst, O(n) best (nearly sorted)",
    merge: "O(n log n) all cases",
    quick: "O(n log n) average, O(n²) worst (bad pivot)",
  }[key];
}

// program snippets
function programSnippets(algo, lang) {
  const code = {
    bubble: {
      cpp: `// Bubble Sort - C++
#include <bits/stdc++.h>
using namespace std;
void bubble(vector<int>& a){
  int n=a.size();
  for(int i=0;i<n-1;i++){
    for(int j=0;j<n-i-1;j++){
      if(a[j]>a[j+1]) swap(a[j],a[j+1]);
    }
  }
}
int main(){
  vector<int> a={5,2,9,1,5,6};
  bubble(a);
  for(int v:a) cout<<v<<\" \";
}`,
      java: `// Bubble Sort - Java
class Bubble {
  static void bubble(int[] a){
    int n=a.length;
    for(int i=0;i<n-1;i++){
      for(int j=0;j<n-i-1;j++){
        if(a[j]>a[j+1]){
          int t=a[j]; a[j]=a[j+1]; a[j+1]=t;
        }
      }
    }
  }
  public static void main(String[] args){
    int[] a = {5,2,9,1,5,6};
    bubble(a);
    for(int v:a) System.out.print(v+\" \");
  }
}`,
      py: `# Bubble Sort - Python
def bubble(a):
    n=len(a)
    for i in range(n-1):
        for j in range(n-i-1):
            if a[j]>a[j+1]:
                a[j],a[j+1]=a[j+1],a[j]
a=[5,2,9,1,5,6]
bubble(a)
print(a)`
    },
    selection: {
      cpp: `// Selection Sort - C++
#include <bits/stdc++.h>
using namespace std;
void selectionSort(vector<int>& a){
  int n=a.size();
  for(int i=0;i<n-1;i++){
    int minIdx=i;
    for(int j=i+1;j<n;j++) if(a[j]<a[minIdx]) minIdx=j;
    swap(a[i], a[minIdx]);
  }
}`,
      java: `// Selection Sort - Java
class Selection {
  static void sel(int[] a){
    int n=a.length;
    for(int i=0;i<n-1;i++){
      int min=i;
      for(int j=i+1;j<n;j++) if(a[j]<a[min]) min=j;
      int t=a[min]; a[min]=a[i]; a[i]=t;
    }
  }
}`,
      py: `# Selection Sort - Python
def selection(a):
    n=len(a)
    for i in range(n-1):
        min_i=i
        for j in range(i+1,n):
            if a[j]<a[min_i]: min_i=j
        a[i],a[min_i]=a[min_i],a[i]`
    },
    insertion: {
      cpp: `// Insertion Sort - C++
#include <bits/stdc++.h>
using namespace std;
void insertionSort(vector<int>& a){
  int n=a.size();
  for(int i=1;i<n;i++){
    int key=a[i], j=i-1;
    while(j>=0 && a[j]>key){ a[j+1]=a[j]; j--; }
    a[j+1]=key;
  }
}`,
      java: `// Insertion Sort - Java
class Insertion {
  static void insertSort(int[] a){
    for(int i=1;i<a.length;i++){
      int key=a[i], j=i-1;
      while(j>=0 && a[j]>key){ a[j+1]=a[j]; j--; }
      a[j+1]=key;
    }
  }
}`,
      py: `# Insertion Sort - Python
def insertion(a):
    for i in range(1,len(a)):
        key=a[i]
        j=i-1
        while j>=0 and a[j]>key:
            a[j+1]=a[j]; j-=1
        a[j+1]=key`
    },
    merge: {
      cpp: `// Merge Sort - C++
#include <bits/stdc++.h>
using namespace std;
void mergeSort(vector<int>& a, int l, int r){
  if(l>=r) return;
  int m=(l+r)/2;
  mergeSort(a,l,m);
  mergeSort(a,m+1,r);
  vector<int> tmp;
  int i=l,j=m+1;
  while(i<=m && j<=r){
    if(a[i]<=a[j]) tmp.push_back(a[i++]);
    else tmp.push_back(a[j++]);
  }
  while(i<=m) tmp.push_back(a[i++]);
  while(j<=r) tmp.push_back(a[j++]);
  for(int k=l;k<=r;k++) a[k]=tmp[k-l];
}`,
      java: `// Merge Sort - Java
class Merge {
  static void mergeSort(int[] a, int l, int r){
    if(l>=r) return;
    int m=(l+r)/2;
    mergeSort(a,l,m);
    mergeSort(a,m+1,r);
    int[] tmp = new int[r-l+1];
    int i=l,j=m+1,k=0;
    while(i<=m && j<=r){
      if(a[i]<=a[j]) tmp[k++]=a[i++];
      else tmp[k++]=a[j++];
    }
    while(i<=m) tmp[k++]=a[i++];
    while(j<=r) tmp[k++]=a[j++];
    for(k=0;k<tmp.length;k++) a[l+k]=tmp[k];
  }
}`,
      py: `# Merge Sort - Python
def merge_sort(a):
    if len(a)<=1: return a
    m=len(a)//2
    L=merge_sort(a[:m])
    R=merge_sort(a[m:])
    res=[]
    i=j=0
    while i<len(L) and j<len(R):
        if L[i]<=R[j]: res.append(L[i]); i+=1
        else: res.append(R[j]); j+=1
    res.extend(L[i:]); res.extend(R[j:])
    return res`
    },
    quick: {
      cpp: `// Quick Sort - C++
#include <bits/stdc++.h>
using namespace std;
int partition(vector<int>& a, int l, int r){
  int pivot=a[r];
  int i=l-1;
  for(int j=l;j<r;j++){
    if(a[j]<pivot){ i++; swap(a[i],a[j]); }
  }
  swap(a[i+1], a[r]);
  return i+1;
}
void quickSort(vector<int>& a,int l,int r){
  if(l<r){
    int p=partition(a,l,r);
    quickSort(a,l,p-1);
    quickSort(a,p+1,r);
  }
}`,
      java: `// Quick Sort - Java
class Quick {
  static int partition(int[] a,int l,int r){
    int pivot=a[r], i=l-1;
    for(int j=l;j<r;j++){
      if(a[j]<pivot){ i++; int t=a[i]; a[i]=a[j]; a[j]=t; }
    }
    int t=a[i+1]; a[i+1]=a[r]; a[r]=t;
    return i+1;
  }
  static void quickSort(int[] a,int l,int r){
    if(l<r){
      int p=partition(a,l,r);
      quickSort(a,l,p-1);
      quickSort(a,p+1,r);
    }
  }
}`,
      py: `# Quick Sort - Python
def partition(a,l,r):
    pivot=a[r]; i=l-1
    for j in range(l,r):
        if a[j]<pivot:
            i+=1; a[i],a[j]=a[j],a[i]
    a[i+1],a[r]=a[r],a[i+1]; return i+1
def quick(a,l,r):
    if l<r:
        p=partition(a,l,r)
        quick(a,l,p-1); quick(a,p+1,r)`
    }
  };

  const text = code[algo] && code[algo][lang] ? code[algo][lang] : "// snippet not available";
  return text;
}

/* -----------------------------------------
   Embedded CSS for the component
   (kept here so file is self-contained)
------------------------------------------*/
const styles = `
/* Fonts */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=Playfair+Display:wght@600;700&display=swap');

.sv-root{
  font-family: Inter, system-ui, Arial;
  color:#e6eef6;
  background: linear-gradient(180deg,#071021 0%, #071022 50%, #021122 100%);
  padding:20px;
  min-height:100vh;
}
.sv-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;gap:20px}
.sv-brand{display:flex;gap:12px;align-items:center}
.sv-logo{background:linear-gradient(90deg,#6d28d9,#0ea5a4);padding:12px;border-radius:12px;font-size:20px}
.sv-title{font-family: 'Playfair Display', serif;font-size:20px}
.sv-sub{font-size:12px;color:#9aa6b2}

.sv-controls{display:flex;gap:10px;align-items:center}
.sv-select select, .sv-input input, .sv-input select{padding:8px;border-radius:8px;border:none;background:rgba(255,255,255,0.04);color:inherit}
.sv-input{display:flex;flex-direction:column;font-size:12px;color:#9aa6b2}
.sv-btn{padding:8px 12px;border-radius:8px;border:none;background:rgba(255,255,255,0.04);color:inherit;cursor:pointer}
.sv-btn.primary{background:linear-gradient(90deg,#6d28d9,#0ea5a4);color:#011020}
.sv-btn.danger{background:#ef4444;color:white}

.sv-content{display:grid;grid-template-columns: 1fr 360px;gap:16px}
.sv-left{display:flex;flex-direction:column;gap:12px}
.sv-right{display:flex;flex-direction:column;gap:12px}

.sv-card{background:linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0.01));padding:12px;border-radius:12px;box-shadow: 0 8px 30px rgba(2,6,23,0.6)}
.sv-theory h3{margin:0 0 6px 0}
.muted{color:#9aa6b2;font-size:13px}
.small{font-size:12px}

.bars{display:flex;gap:8px;align-items:end;height:320px;padding:12px}
.bar{flex:1;min-width:18px;display:flex;flex-direction:column;align-items:center;position:relative}
.bar-inner{width:100%;border-radius:8px;background:linear-gradient(180deg,#1f2937,#374151)}
.bar-normal .bar-inner{background:linear-gradient(180deg,#1f2937,#374151)}
.bar-compare .bar-inner{background:linear-gradient(180deg,#f97316,#f59e0b);box-shadow:0 8px 30px rgba(249,115,22,0.12)}
.bar-swap .bar-inner{background:linear-gradient(180deg,#ef4444,#f97316);box-shadow:0 8px 40px rgba(239,68,68,0.12)}
.bar-overwrite .bar-inner{background:linear-gradient(180deg,#06b6d4,#0ea5a4)}
.bar-pivot .bar-inner{background:linear-gradient(180deg,#7c3aed,#6d28d9)}
.bar-range .bar-inner{background:linear-gradient(180deg,#065f46,#10b981)}
.bar-sorted .bar-inner{background:linear-gradient(180deg,#0ea5a4,#34d399)}

.bar-meta{display:flex;justify-content:space-between;width:100%;margin-top:8px;color:#9aa6b2;font-size:12px;align-items:center}
.val{font-weight:700}
.idx{background:rgba(255,255,255,0.02);padding:3px 6px;border-radius:6px;font-size:11px}

.sv-info{display:flex;gap:12px;margin-top:8px;color:#9aa6b2}
.sv-log, .sv-trace, .sv-code{min-height:140px}
.sv-log-head{display:flex;justify-content:space-between;align-items:center}
.sv-log-body{background:rgba(255,255,255,0.02);padding:8px;border-radius:8px;margin-top:8px;max-height:360px;overflow:auto}
.log-entry{padding:8px;border-radius:8px;margin-bottom:6px;background:linear-gradient(180deg,rgba(255,255,255,0.01),transparent);font-size:13px}
.trace-body{max-height:220px;overflow:auto}
.trace-table{width:100%;border-collapse:collapse;color:#9aa6b2}
.trace-table th{font-size:12px;text-align:left;padding:6px}
.trace-table td{padding:6px 0;border-top:1px dashed rgba(255,255,255,0.03)}
.code-head{display:flex;justify-content:space-between;align-items:center}
.lang-tabs button{margin-left:8px;padding:6px 8px;border-radius:6px;border:none;background:rgba(255,255,255,0.02);color:#9aa6b2;cursor:pointer}
.lang-tabs button.active{background:linear-gradient(90deg,#6d28d9,#0ea5a4);color:#021229}
.code-block{background:#021022;color:#a8f0d8;padding:10px;border-radius:8px;max-height:320px;overflow:auto;white-space:pre-wrap;font-family:monospace;font-size:13px}

.sv-footer{display:flex;justify-content:space-between;margin-top:16px;color:#9aa6b2;font-size:13px}

/* responsive */
@media (max-width: 980px){
  .sv-content{grid-template-columns:1fr; }
  .bars{height:220px}
}
`;

/* ------------------------------------------------------------------
   End of component
   ------------------------------------------------------------------ */
