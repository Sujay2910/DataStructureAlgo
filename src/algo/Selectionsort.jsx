import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function BubbleSortVisualization() {
  const [array, setArray] = useState([23, 1, 10, 5, 2]);
  const [inputValue, setInputValue] = useState("");
  const [steps, setSteps] = useState([]);
  const [selectedLang, setSelectedLang] = useState("c");

  // Code snippets
  const codeSnippets = {
    c: `#include <stdio.h>
void bubbleSort(int arr[], int n) {
  for (int i = 0; i < n-1; i++) {
    for (int j = 0; j < n-i-1; j++) {
      if (arr[j] > arr[j+1]) {
        int temp = arr[j];
        arr[j] = arr[j+1];
        arr[j+1] = temp;
      }
    }
  }
}
int main() {
  int arr[] = {23, 1, 10, 5, 2};
  int n = 5;
  bubbleSort(arr, n);
  for (int i=0;i<n;i++) printf("%d ", arr[i]);
  return 0;
}`,
    cpp: `#include <iostream>
using namespace std;
void bubbleSort(int arr[], int n) {
  for (int i=0;i<n-1;i++) {
    for (int j=0;j<n-i-1;j++) {
      if (arr[j] > arr[j+1]) {
        int temp = arr[j];
        arr[j] = arr[j+1];
        arr[j+1] = temp;
      }
    }
  }
}
int main() {
  int arr[] = {23, 1, 10, 5, 2};
  int n = 5;
  bubbleSort(arr, n);
  for (int i=0;i<n;i++) cout << arr[i] << " ";
  return 0;
}`,
    java: `class BubbleSort {
  void sort(int arr[]) {
    int n = arr.length;
    for (int i=0;i<n-1;i++) {
      for (int j=0;j<n-i-1;j++) {
        if (arr[j] > arr[j+1]) {
          int temp = arr[j];
          arr[j] = arr[j+1];
          arr[j+1] = temp;
        }
      }
    }
  }
  public static void main(String[] args) {
    int arr[] = {23, 1, 10, 5, 2};
    BubbleSort ob = new BubbleSort();
    ob.sort(arr);
    for (int x: arr) System.out.print(x + " ");
  }
}`,
    python: `def bubbleSort(arr):
  n = len(arr)
  for i in range(n-1):
    for j in range(n-i-1):
      if arr[j] > arr[j+1]:
        arr[j], arr[j+1] = arr[j+1], arr[j]

arr = [23, 1, 10, 5, 2]
bubbleSort(arr)
print(arr)`,
  };

  // Generate steps
  const generateSteps = () => {
    let arr = [...array];
    let allSteps = [
      {
        pass: "Initially",
        before: [...arr],
        after: [...arr],
        i: -1,
        j: -1,
        action: "Start with the unsorted array.",
        reason: "We will compare adjacent elements and swap if needed.",
      },
    ];

    let n = arr.length;
    for (let i = 0; i < n - 1 && i < 4; i++) { // only 4 passes
      for (let j = 0; j < n - i - 1; j++) {
        let before = [...arr];
        let action = `Compare ${arr[j]} and ${arr[j + 1]}.`;
        let reason = "If left element is bigger, swap them.";

        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          action += ` Swap ${arr[j + 1]} and ${arr[j]}.`;
          reason = "Swap ensures larger element bubbles right.";
        }

        allSteps.push({
          pass: `Pass ${i + 1}`,
          before,
          after: [...arr],
          i,
          j,
          action,
          reason,
        });
      }
    }

    setSteps(allSteps);
  };

  // Handle user input
  const handleInputArray = () => {
    if (!inputValue.trim()) return;
    let userArr = inputValue
      .split(",")
      .map((num) => parseInt(num.trim()))
      .filter((n) => !isNaN(n));
    if (userArr.length > 0) {
      setArray(userArr);
      setSteps([]);
    }
  };

  // Coloring helper
  const getColor = (idx, step) => {
    if (step.j === idx || step.j + 1 === idx) return "bg-green-300"; // compared pair
    if (idx >= array.length - step.i) return "bg-blue-300"; // sorted part at end
    return "bg-red-300"; // unsorted
  };

  return (
    <>
      <Navbar />
      <div className="p-6 flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-6">Bubble Sort Visualization</h1>
      <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white/90 dark:bg-slate-800 rounded-2xl shadow-lg p-6 ring-1 ring-slate-200">
      <h1 className="text-2xl font-semibold mb-4">Bubble Sort</h1>


      <section className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
      <div>
      <h2 className="font-medium">Definition</h2>
      <p>
      <strong>Bubble Sort</strong> is a simple comparison-based sorting algorithm in which
      adjacent elements are repeatedly compared and swapped if they are in the wrong order.
      </p>
      </div>


      <div>
      <h2 className="font-medium">Algorithm Steps</h2>
      <ol className="list-decimal pl-5">
      <li>Start from the first element of the array.</li>
      <li>Compare the current element with the next element.</li>
      <li>If the current element is greater than the next element, swap them.</li>
      <li>Move to the next element and repeat steps 2-3 for all elements.</li>
      <li>Repeat the process for all elements until the array is sorted.</li>
      </ol>
      </div>
      </section>
      </div>
      </div>
        {/* Input Section */}
        <div className="mb-6 flex space-x-2">
          <input
            type="text"
            placeholder="Enter numbers (e.g. 12,5,7,3)"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="px-4 py-2 border rounded w-80"
          />
          <button
            onClick={handleInputArray}
            className="px-4 py-2 bg-green-500 text-white rounded shadow hover:bg-green-600"
          >
            Set Array
          </button>
        </div>

        {/* Current Array */}
        <div className="mb-6">
          <h2 className="font-semibold text-lg mb-2">Current Array:</h2>
          <div className="flex space-x-2">
            {array.map((num, idx) => (
              <div
                key={idx}
                className="w-10 h-10 flex items-center justify-center rounded bg-blue-100 border"
              >
                {num}
              </div>
            ))}
          </div>
        </div>

        {/* Show Steps */}
        <button
          onClick={generateSteps}
          className="px-6 py-2 bg-indigo-600 text-white rounded shadow hover:bg-indigo-700 mb-6"
        >
          Show Steps
        </button>

        {/* Steps Visualization */}
        <div className="space-y-8 w-full max-w-4xl mb-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 border"
            >
              <h2 className="text-xl font-semibold mb-4">{step.pass}</h2>

              {/* Before & After */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex space-x-2">
                  {step.before.map((num, idx) => (
                    <div
                      key={idx}
                      className={`w-10 h-10 flex items-center justify-center rounded border ${getColor(
                        idx,
                        step
                      )}`}
                    >
                      {num}
                    </div>
                  ))}
                </div>

                <span className="text-2xl">➡️</span>

                <div className="flex space-x-2">
                  {step.after.map((num, idx) => (
                    <div
                      key={idx}
                      className={`w-10 h-10 flex items-center justify-center rounded border ${getColor(
                        idx,
                        step
                      )}`}
                    >
                      {num}
                    </div>
                  ))}
                </div>
              </div>

              {/* Explanation */}
              <p className="text-blue-700 font-semibold">
                👉 Action: {step.action}
              </p>
              <p className="text-gray-700">💡 Reason: {step.reason}</p>
            </div>
          ))}
        </div>

        {/* Code Section */}
        <div className="w-full max-w-4xl bg-gray-50 rounded-xl shadow-md p-6 border">
          <h2 className="text-2xl font-bold mb-4">Bubble Sort Programs</h2>
          <div className="flex space-x-4 mb-4">
            {["c", "cpp", "java", "python"].map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLang(lang)}
                className={`px-4 py-2 rounded ${
                  selectedLang === lang
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
          <pre className="bg-black text-green-400 p-4 rounded-lg overflow-x-auto">
            <code>{codeSnippets[selectedLang]}</code>
          </pre>
        </div>
      </div>
      <Footer />
    </>
  );
}
