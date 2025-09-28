import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function SelectionSortVisualization() {
  const [array, setArray] = useState([64, 25, 12, 22, 11]); // default array
  const [inputValue, setInputValue] = useState("");
  const [steps, setSteps] = useState([]);
  const [selectedLang, setSelectedLang] = useState("c"); // default language

  // Code snippets
  const codeSnippets = {
    c: `#include <stdio.h>
void selectionSort(int arr[], int n) {
  for (int i = 0; i < n-1; i++) {
    int min_idx = i;
    for (int j = i+1; j < n; j++)
      if (arr[j] < arr[min_idx]) min_idx = j;
    int temp = arr[min_idx];
    arr[min_idx] = arr[i];
    arr[i] = temp;
  }
}
int main() {
  int arr[] = {64, 25, 12, 22, 11};
  int n = 5;
  selectionSort(arr, n);
  for (int i = 0; i < n; i++) printf("%d ", arr[i]);
  return 0;
}`,
    cpp: `#include <iostream>
using namespace std;
void selectionSort(int arr[], int n) {
  for (int i = 0; i < n-1; i++) {
    int min_idx = i;
    for (int j = i+1; j < n; j++)
      if (arr[j] < arr[min_idx]) min_idx = j;
    swap(arr[min_idx], arr[i]);
  }
}
int main() {
  int arr[] = {64, 25, 12, 22, 11};
  int n = 5;
  selectionSort(arr, n);
  for (int i = 0; i < n; i++) cout << arr[i] << " ";
  return 0;
}`,
    java: `class SelectionSort {
  void sort(int arr[]) {
    int n = arr.length;
    for (int i = 0; i < n-1; i++) {
      int min_idx = i;
      for (int j = i+1; j < n; j++)
        if (arr[j] < arr[min_idx]) min_idx = j;
      int temp = arr[min_idx];
      arr[min_idx] = arr[i];
      arr[i] = temp;
    }
  }
  public static void main(String args[]) {
    int arr[] = {64, 25, 12, 22, 11};
    SelectionSort ob = new SelectionSort();
    ob.sort(arr);
    for (int x : arr) System.out.print(x + " ");
  }
}`,
    python: `def selectionSort(arr):
  for i in range(len(arr)):
    min_idx = i
    for j in range(i+1, len(arr)):
      if arr[j] < arr[min_idx]:
        min_idx = j
    arr[i], arr[min_idx] = arr[min_idx], arr[i]

arr = [64, 25, 12, 22, 11]
selectionSort(arr)
print(arr)`,
  };

  // Generate Steps
  const generateSteps = () => {
    let arr = [...array];
    let allSteps = [];

    for (let i = 0; i < arr.length - 1; i++) {
      let min_idx = i;
      let before = [...arr];

      // Find min in the rest of array
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[j] < arr[min_idx]) min_idx = j;
      }

      // Swap min with first element of unsorted part
      [arr[i], arr[min_idx]] = [arr[min_idx], arr[i]];

      allSteps.push({
        pass: `Pass ${i + 1}`,
        before,
        after: [...arr],
        action: `Smallest element in unsorted part is ${arr[i]} (placed at position ${i}).`,
        reason: `Selection sort picks the minimum element from the unsorted part and places it in the correct position.`,
      });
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
      setSteps([]); // reset steps
    }
  };

  return (
    <>
      <Navbar />
      <div className="p-6 flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-6">
          Selection Sort Visualization
        </h1>
<div className="max-w-3xl mx-auto p-6">
<div className="bg-white/90 dark:bg-slate-800 rounded-2xl shadow-lg p-6 ring-1 ring-slate-200">
<h1 className="text-2xl font-semibold mb-4">Selection Sort</h1>


<section className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
<div>
<h2 className="font-medium">Definition</h2>
<p>
<strong>Selection Sort</strong> is a simple comparison-based sorting algorithm that divides the
array into a <strong>sorted</strong> and <strong>unsorted</strong> part.
</p>
<p>
It repeatedly selects the <strong>smallest (or largest) element</strong> from the unsorted part
and moves it to the end of the sorted part.
</p>
</div>


<div>
<h2 className="font-medium">Algorithm Steps</h2>
<ol className="list-decimal pl-5">
<li>Start from the first element as the minimum.</li>
<li>Compare this element with the rest of the unsorted array.</li>
<li>If a smaller element is found, mark it as the new minimum.</li>
<li>Swap the minimum element with the first element of the unsorted part.</li>
<li>Move the boundary of the sorted part by one element.</li>
<li>Repeat until the array is fully sorted.</li>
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
                      className="w-10 h-10 flex items-center justify-center rounded bg-red-100 border"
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
                      className="w-10 h-10 flex items-center justify-center rounded bg-green-100 border"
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
          <h2 className="text-2xl font-bold mb-4">Selection Sort Programs</h2>

          {/* Language Buttons */}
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

          {/* Code Box */}
          <pre className="bg-black text-green-400 p-4 rounded-lg overflow-x-auto">
            <code>{codeSnippets[selectedLang]}</code>
          </pre>
        </div>
      </div>
      <Footer />
    </>
  );
}
