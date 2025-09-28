// ArrayVisualizer.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function ArrayVisualizer() {
  const [arr, setArr] = useState([10, 20, 30]);
  const [input, setInput] = useState("");
  const [indexInput, setIndexInput] = useState("");
  const [steps, setSteps] = useState([]);
  const [highlightIndex, setHighlightIndex] = useState(null);
  const [selectedLang, setSelectedLang] = useState(""); // C, C++, Java, Python

  const addStep = (log, reason, type = "info") => {
    setSteps((prev) => [...prev, { log, reason, type }]);
  };

  const addElement = () => {
    if (input !== "") {
      setArr([...arr, Number(input)]);
      addStep(
        `Added ${input} at index ${arr.length}`,
        `We appended ${input} at the end because arrays grow sequentially.`,
        "success"
      );
      setHighlightIndex(arr.length);
      setTimeout(() => setHighlightIndex(null), 1000);
      setInput("");
    } else {
      alert("⚠ Cannot add: value is empty");
      addStep("⚠ Cannot add: value is empty", "Add requires a valid number.", "error");
    }
  };

  const updateAtIndex = () => {
    if (indexInput === "" || input === "") {
      alert("⚠ Cannot update: index or value is empty");
      addStep(
        "⚠ Cannot update: index or value is empty",
        "Update needs both index and new value.",
        "error"
      );
      return;
    }
    const idx = Number(indexInput);
    if (idx >= 0 && idx < arr.length) {
      const updated = [...arr];
      updated[idx] = Number(input);
      setArr(updated);
      addStep(
        `Updated index ${idx} → ${input}`,
        `The value at index ${idx} was replaced by ${input}. Arrays allow direct access via index.`,
        "success"
      );
      setHighlightIndex(idx);
      setTimeout(() => setHighlightIndex(null), 1000);
      setInput("");
      setIndexInput("");
    } else {
      alert("⚠ Invalid index for update");
      addStep("⚠ Invalid index for update", "Update failed because index was out of bounds.", "error");
    }
  };

  const deleteAtIndex = () => {
    if (indexInput === "") {
      alert("⚠ Cannot delete: index is empty");
      addStep("⚠ Cannot delete: index is empty", "Delete needs a valid index.", "error");
      return;
    }
    const idx = Number(indexInput);
    if (idx >= 0 && idx < arr.length) {
      const removed = arr[idx];
      const newArr = arr.filter((_, i) => i !== idx);
      setArr(newArr);
      addStep(
        `Deleted element ${removed} from index ${idx}`,
        `Removed ${removed} and shifted elements after index ${idx} left.`,
        "success"
      );
      setHighlightIndex(idx);
      setTimeout(() => setHighlightIndex(null), 1000);
      setIndexInput("");
    } else {
      alert("⚠ Invalid index for delete");
      addStep("⚠ Invalid index for delete", "Delete failed because index was out of bounds.", "error");
    }
  };

  // Programs for each language
  const programs = {
    C: `#include <stdio.h>
int main() {
  int arr[3] = {10, 20, 30};
  printf("%d\\n", arr[0]);
  return 0;
}`,
    "C++": `#include <iostream>
using namespace std;
int main() {
  int arr[3] = {10, 20, 30};
  cout << arr[0] << endl;
  return 0;
}`,
    Java: `public class Main {
  public static void main(String[] args) {
    int[] arr = {10, 20, 30};
    System.out.println(arr[0]);
  }
}`,
    Python: `arr = [10, 20, 30]
print(arr[0])`
  };

  return (
    <>
    <Navbar/>
    <div className="flex flex-col items-center p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Array Visualizer</h1>
      <section className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
      <div>
      <h2 className="font-medium">Definition</h2>
      <p>
      An <strong>array</strong> is a collection of elements of the same data type stored
      in contiguous memory locations, which can be accessed using an index.
      </p>
      </div>


      <div>
      <h2 className="font-medium">Features of Array</h2>
      <ul className="list-disc pl-5">
      <li>Stores multiple values of same type in a single variable.</li>
      <li>Index starts from 0.</li>
      <li>Provides random access to elements.</li>
      <li>Size is fixed once declared.</li>
      <li>Memory is allocated contiguously.</li>
      </ul>
      </div>


      <div>
      <h2 className="font-medium">Types of Array</h2>
      <p><strong>One-Dimensional Array →</strong> Linear list of elements.</p>
      <pre className="bg-slate-100 dark:bg-slate-900 p-2 rounded text-xs overflow-x-auto">
      {`int arr[5] = {10, 20, 30, 40, 50};`}
      </pre>


      <p className="mt-2"><strong>Two-Dimensional Array →</strong> Table or matrix form.</p>
      <pre className="bg-slate-100 dark:bg-slate-900 p-2 rounded text-xs overflow-x-auto">
      {`int mat[2][3] = {{1,2,3},{4,5,6}};`}
      </pre>


      <p className="mt-2"><strong>Multi-Dimensional Array →</strong> Extension of 2D arrays.</p>
      </div>


      <div>
      <h2 className="font-medium">Advantages</h2>
      <ul className="list-disc pl-5">
      <li>Easy to access elements using index.</li>
      <li>Reduces code (no need of multiple variables).</li>
      <li>Useful in storing data structures (like matrices, strings).</li>
      </ul>
      </div>


      <div>
      <h2 className="font-medium">Disadvantages</h2>
      <ul className="list-disc pl-5">
      <li>Fixed size (cannot grow/shrink).</li>
      <li>Stores only same data type.</li>
      </ul>
      </div>
      </section>
      {/* Controls */}
      <div className="mb-6 flex flex-col gap-3 items-center">
        <div className="flex gap-2">
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter number"
            className="border px-3 py-2 rounded shadow"
          />
          <button onClick={addElement} className="bg-green-500 text-white px-4 py-2 rounded shadow">
            Add (at end)
          </button>
        </div>

        <div className="flex gap-2">
          <input
            type="number"
            value={indexInput}
            onChange={(e) => setIndexInput(e.target.value)}
            placeholder="Enter index"
            className="border px-3 py-2 rounded shadow"
          />
          <button onClick={updateAtIndex} className="bg-yellow-500 text-white px-4 py-2 rounded shadow">
            Update at Index
          </button>
          <button onClick={deleteAtIndex} className="bg-red-500 text-white px-4 py-2 rounded shadow">
            Delete at Index
          </button>
        </div>
      </div>

      {/* Visualization */}
      <h2 className="text-xl font-semibold mb-2">Array Representation:</h2>
      <div className="flex gap-4 mt-2">
        <AnimatePresence>
          {arr.map((num, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className={`w-20 h-24 flex flex-col items-center justify-between font-bold rounded-lg shadow-lg ${
                highlightIndex === index ? "bg-green-600" : "bg-blue-500"
              } text-white`}
            >
              <div className="mt-4 text-lg">{num}</div>
              <div className="w-full border-t border-white"></div>
              <div className="mb-2 text-sm text-yellow-300">Index {index}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Panels */}
      <div className="mt-8 w-full max-w-4xl flex flex-col gap-6">
        
        {/* Step-by-Step Explanation */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Step-by-Step Explanation:</h2>
          <div className="flex flex-col gap-3">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg shadow-md ${
                  step.type === "success"
                    ? "bg-green-100 border-l-4 border-green-500"
                    : "bg-red-100 border-l-4 border-red-500"
                }`}
              >
                <p className="font-bold text-gray-800">{step.log}</p>
                <p className="text-sm text-gray-600">{step.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Complexity Panel */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-2">Array Complexity:</h2>
          <ul className="list-disc pl-5 text-gray-700">
            <li>Access by index: O(1)</li>
            <li>Search: O(n)</li>
            <li>Insertion at end: O(1)</li>
            <li>Insertion at specific index: O(n)</li>
            <li>Deletion: O(n)</li>
          </ul>
        </div>

        {/* Programs Panel */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-2">Array Programs:</h2>
          <div className="flex gap-2 mb-4">
            {["C", "C++", "Java", "Python"].map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLang(lang)}
                className={`px-3 py-1 rounded shadow ${
                  selectedLang === lang ? "bg-blue-500 text-white" : "bg-gray-200"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {selectedLang && (
            <pre className="bg-black text-green-400 p-4 rounded-lg overflow-x-auto">{programs[selectedLang]}</pre>
          )}
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}
