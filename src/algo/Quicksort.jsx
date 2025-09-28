// QuickSortVisualizer.jsx
import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function QuickSortVisualizer() {
  const [array, setArray] = useState([10, 7, 8, 9, 1, 5]);
  const [inputValue, setInputValue] = useState("");
  const [steps, setSteps] = useState([]);
  const [selectedLang, setSelectedLang] = useState("c");

  const codeSnippets = {
    c: `#include <stdio.h>

void swap(int* a, int* b) {
    int t = *a; 
    *a = *b; 
    *b = t;
}

int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(&arr[i], &arr[j]);
        }
    }
    swap(&arr[i + 1], &arr[high]);
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

int main() {
    int arr[] = {10, 7, 8, 9, 1, 5};
    int n = sizeof(arr)/sizeof(arr[0]);
    quickSort(arr, 0, n - 1);
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    return 0;
}
`,
    cpp: `#include <iostream>
using namespace std;

void swap(int* a, int* b) {
    int t = *a; 
    *a = *b; 
    *b = t;
}

int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(&arr[i], &arr[j]);
        }
    }
    swap(&arr[i + 1], &arr[high]);
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

int main() {
    int arr[] = {10, 7, 8, 9, 1, 5};
    int n = sizeof(arr)/sizeof(arr[0]);
    quickSort(arr, 0, n - 1);
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}
`,
    java: `class QuickSort {
    int partition(int arr[], int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] < pivot) {
                i++;
                int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
            }
        }
        int temp = arr[i+1]; arr[i+1] = arr[high]; arr[high] = temp;
        return i + 1;
    }

    void sort(int arr[], int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            sort(arr, low, pi - 1);
            sort(arr, pi + 1, high);
        }
    }

    public static void main(String args[]) {
        int arr[] = {10, 7, 8, 9, 1, 5};
        int n = arr.length;
        QuickSort ob = new QuickSort();
        ob.sort(arr, 0, n - 1);
        for (int x : arr) System.out.print(x + " ");
    }
}
`,
    python: `def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] < pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i+1], arr[high] = arr[high], arr[i+1]
    return i + 1

def quickSort(arr, low, high):
    if low < high:
        pi = partition(arr, low, high)
        quickSort(arr, low, pi-1)
        quickSort(arr, pi+1, high)

arr = [10, 7, 8, 9, 1, 5]
quickSort(arr, 0, len(arr)-1)
print(arr)
`,
  };

  // Generate steps with pivot highlighting
  const generateSteps = () => {
    let arr = [...array];
    let allSteps = [];

    const quickSortSteps = (arr, low, high) => {
      if (low < high) {
        let pivot = arr[high];
        let i = low - 1;

        let stepBefore = [...arr];
        let swapDetails = [];

        for (let j = low; j < high; j++) {
          if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
            swapDetails.push({ i, j });
          }
        }
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        let pi = i + 1;

        allSteps.push({
          pivot,
          low,
          high,
          before: stepBefore,
          after: [...arr],
          swaps: swapDetails,
          action: `Placed pivot ${pivot} at index ${pi}. Subarray [${low}, ${high}] is partitioned.`,
          reason: `Elements left of pivot < ${pivot}, elements right > ${pivot}.`,
        });

        quickSortSteps(arr, low, pi - 1);
        quickSortSteps(arr, pi + 1, high);
      }
    };

    quickSortSteps(arr, 0, arr.length - 1);
    setSteps(allSteps);
  };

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

  return (
    <>
      <Navbar />
      <div className="p-6 flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-6">Quick Sort Visualization</h1>
      <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white/90 dark:bg-slate-800 rounded-2xl shadow-lg p-6 ring-1 ring-slate-200">
      <h1 className="text-2xl font-semibold mb-4">Quick Sort</h1>


      <section className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
      <div>
      <h2 className="font-medium">Definition</h2>
      <p>
      <strong>Quick Sort</strong> is a divide-and-conquer sorting algorithm that selects a
      <strong>pivot element</strong> and partitions the array into two subarrays: elements less than pivot and elements greater than pivot.
      </p>
      <p>The subarrays are then sorted recursively.</p>
      </div>


      <div>
      <h2 className="font-medium">Algorithm Steps</h2>
      <ol className="list-decimal pl-5">
      <li>Choose a pivot element from the array.</li>
      <li>Partition the array so that elements smaller than pivot are on the left, and larger are on the right.</li>
      <li>Recursively apply the above steps to the left and right subarrays.</li>
      <li>Combine the subarrays to get the sorted array.</li>
      </ol>
      </div>
      </section>
      </div>
      </div>
        {/* Input */}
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
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Set Array
          </button>
        </div>

        {/* Current Array */}
        <div className="mb-6 flex space-x-2">
          {array.map((num, idx) => (
            <div
              key={idx}
              className="w-10 h-10 flex items-center justify-center rounded bg-blue-100 border"
            >
              {num}
            </div>
          ))}
        </div>

        {/* Show Steps */}
        <button
          onClick={generateSteps}
          className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 mb-6"
        >
          Show Steps
        </button>

        {/* Steps */}
        <div className="space-y-8 w-full max-w-4xl mb-10">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-md p-6 border">
              <h2 className="text-xl font-semibold mb-4">
                Partition Subarray [{step.low}, {step.high}] with Pivot {step.pivot}
              </h2>

              {/* Before & After */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex space-x-2">
                  {step.before.map((num, i) => (
                    <div
                      key={i}
                      className={`w-10 h-10 flex items-center justify-center rounded border ${
                        i === step.high
                          ? "bg-yellow-300 font-bold" // Pivot
                          : step.swaps.some(s => s.i === i || s.j === i)
                          ? "bg-red-200"
                          : "bg-red-100"
                      }`}
                    >
                      {num}
                    </div>
                  ))}
                </div>

                <span className="text-2xl">➡️</span>

                <div className="flex space-x-2">
                  {step.after.map((num, i) => (
                    <div
                      key={i}
                      className={`w-10 h-10 flex items-center justify-center rounded border ${
                        i === step.high
                          ? "bg-yellow-300 font-bold"
                          : step.swaps.some(s => s.i === i || s.j === i)
                          ? "bg-green-200"
                          : "bg-green-100"
                      }`}
                    >
                      {num}
                    </div>
                  ))}
                </div>
              </div>

              {/* Explanation */}
              <p className="text-blue-700 font-semibold">👉 Action: {step.action}</p>
              <p className="text-gray-700">💡 Reason: {step.reason}</p>
            </div>
          ))}
        </div>

        {/* Code Section */}
        <div className="w-full max-w-4xl bg-gray-50 rounded-xl shadow-md p-6 border">
          <h2 className="text-2xl font-bold mb-4">Quick Sort Programs</h2>
          <div className="flex space-x-4 mb-4">
            {["c", "cpp", "java", "python"].map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLang(lang)}
                className={`px-4 py-2 rounded ${
                  selectedLang === lang ? "bg-indigo-600 text-white" : "bg-gray-200"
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
