import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function InsertionSortVisualization() {
  const [array, setArray] = useState([23, 1, 10, 5, 2]); // default array
  const [inputValue, setInputValue] = useState("");
  const [steps, setSteps] = useState([]);
  const [selectedLang, setSelectedLang] = useState("c"); // default language

  // Code snippets
  const codeSnippets = {
    c: `#include <stdio.h>
void insertionSort(int arr[], int n) {
  for (int i = 1; i < n; i++) {
    int key = arr[i];
    int j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}
int main() {
  int arr[] = {23, 1, 10, 5, 2};
  int n = 5;
  insertionSort(arr, n);
  for (int i = 0; i < n; i++) printf("%d ", arr[i]);
  return 0;
}`,
    cpp: `#include <iostream>
using namespace std;
void insertionSort(int arr[], int n) {
  for (int i = 1; i < n; i++) {
    int key = arr[i];
    int j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}
int main() {
  int arr[] = {23, 1, 10, 5, 2};
  int n = 5;
  insertionSort(arr, n);
  for (int i = 0; i < n; i++) cout << arr[i] << " ";
  return 0;
}`,
    java: `class InsertionSort {
  void sort(int arr[]) {
    int n = arr.length;
    for (int i = 1; i < n; ++i) {
      int key = arr[i];
      int j = i - 1;
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        j = j - 1;
      }
      arr[j + 1] = key;
    }
  }
  public static void main(String args[]) {
    int arr[] = {23, 1, 10, 5, 2};
    InsertionSort ob = new InsertionSort();
    ob.sort(arr);
    for (int x : arr) System.out.print(x + " ");
  }
}`,
    python: `def insertionSort(arr):
  for i in range(1, len(arr)):
    key = arr[i]
    j = i - 1
    while j >= 0 and arr[j] > key:
      arr[j + 1] = arr[j]
      j -= 1
    arr[j + 1] = key

arr = [23, 1, 10, 5, 2]
insertionSort(arr)
print(arr)`,
  };

  // Generate Steps (beginner-friendly with explanation)
  const generateSteps = () => {
    let arr = [...array];
    let allSteps = [
      {
        pass: "Initially",
        before: [...arr],
        after: [...arr],
        action: "Start with the unsorted array.",
        reason: "The first element is always considered sorted.",
      },
    ];

    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      let before = [...arr];

      // Step 1: Pick key
      allSteps.push({
        pass: `Pass ${i} (Pick Key)`,
        before,
        after: [...arr],
        action: `Pick key = ${key} from position ${i}.`,
        reason: `We will compare ${key} with the sorted part [${arr
          .slice(0, i)
          .join(", ")}].`,
      });

      // Step 2: Compare and Shift
      while (j >= 0 && arr[j] > key) {
        allSteps.push({
          pass: `Pass ${i} (Compare & Shift)`,
          before: [...arr],
          after: [...arr],
          action: `Compare key (${key}) with ${arr[j]} → since ${arr[j]} > ${key}, shift ${arr[j]} right.`,
          reason: `We move larger elements to the right until we find the correct place for ${key}.`,
        });
        arr[j + 1] = arr[j];
        j--;
      }

      // Step 3: Insert key
      arr[j + 1] = key;
      allSteps.push({
        pass: `Pass ${i} (Insert Key)`,
        before,
        after: [...arr],
        action: `Insert key ${key} at position ${j + 1}.`,
        reason: `Now the sorted portion is [${arr
          .slice(0, i + 1)
          .join(", ")}].`,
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
          Insertion Sort Visualization
        </h1>
        <div className="max-w-3xl mx-auto p-6">
        <div className="bg-white/90 dark:bg-slate-800 rounded-2xl shadow-lg p-6 ring-1 ring-slate-200">
        <h1 className="text-2xl font-semibold mb-4">Insertion Sort</h1>


        <section className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
        <div>
        <h2 className="font-medium">Definition</h2>
        <p>
        <strong>Insertion Sort</strong> is a simple sorting algorithm that builds the final
        sorted array <strong>one element at a time</strong>.
        </p>
        <p>
        It picks an element and inserts it into its correct position in the already
        sorted part of the array.
        </p>
        </div>


        <div>
        <h2 className="font-medium">Algorithm Steps</h2>
        <ol className="list-decimal pl-5">
        <li>Start from the second element (index 1).</li>
        <li>Compare the current element with the elements in the sorted part (left side).</li>
        <li>Shift all elements that are greater than the current element to the right.</li>
        <li>Insert the current element at the correct position.</li>
        <li>Repeat for all elements.</li>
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
          <h2 className="text-2xl font-bold mb-4">Insertion Sort Programs</h2>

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
