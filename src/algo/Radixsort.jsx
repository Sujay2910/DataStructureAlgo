// RadixSortVisualizer.jsx
import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function RadixSortVisualizer() {
  const [array, setArray] = useState([170, 45, 75, 90, 802, 24, 2, 66]);
  const [inputValue, setInputValue] = useState("");
  const [steps, setSteps] = useState([]);
  const [selectedLang, setSelectedLang] = useState("c");

  const codeSnippets = {
    c: `#include <stdio.h>

int getMax(int arr[], int n) {
    int max = arr[0];
    for(int i=1;i<n;i++)
        if(arr[i]>max) max = arr[i];
    return max;
}

void countingSort(int arr[], int n, int exp) {
    int output[n], i, count[10]={0};
    for(i=0;i<n;i++) count[(arr[i]/exp)%10]++;
    for(i=1;i<10;i++) count[i]+=count[i-1];
    for(i=n-1;i>=0;i--){
        output[count[(arr[i]/exp)%10]-1] = arr[i];
        count[(arr[i]/exp)%10]--;
    }
    for(i=0;i<n;i++) arr[i]=output[i];
}

void radixSort(int arr[], int n) {
    int m = getMax(arr, n);
    for(int exp=1; m/exp>0; exp*=10) countingSort(arr, n, exp);
}

int main() {
    int arr[] = {170,45,75,90,802,24,2,66};
    int n = sizeof(arr)/sizeof(arr[0]);
    radixSort(arr,n);
    for(int i=0;i<n;i++) printf("%d ", arr[i]);
    return 0;
}
`,
    cpp: `#include <iostream>
using namespace std;

int getMax(int arr[], int n){
    int max=arr[0];
    for(int i=1;i<n;i++) if(arr[i]>max) max=arr[i];
    return max;
}

void countingSort(int arr[], int n, int exp){
    int output[n], count[10]={0};
    for(int i=0;i<n;i++) count[(arr[i]/exp)%10]++;
    for(int i=1;i<10;i++) count[i]+=count[i-1];
    for(int i=n-1;i>=0;i--){
        output[count[(arr[i]/exp)%10]-1]=arr[i];
        count[(arr[i]/exp)%10]--;
    }
    for(int i=0;i<n;i++) arr[i]=output[i];
}

void radixSort(int arr[], int n){
    int m=getMax(arr,n);
    for(int exp=1;m/exp>0;exp*=10) countingSort(arr,n,exp);
}

int main(){
    int arr[] = {170,45,75,90,802,24,2,66};
    int n=sizeof(arr)/sizeof(arr[0]);
    radixSort(arr,n);
    for(int i=0;i<n;i++) cout<<arr[i]<<" ";
    return 0;
}
`,
    java: `class RadixSort{
    static int getMax(int arr[]){
        int max=arr[0];
        for(int i=1;i<arr.length;i++) if(arr[i]>max) max=arr[i];
        return max;
    }

    static void countingSort(int arr[], int exp){
        int n=arr.length;
        int output[]=new int[n];
        int count[]=new int[10];
        for(int i=0;i<n;i++) count[(arr[i]/exp)%10]++;
        for(int i=1;i<10;i++) count[i]+=count[i-1];
        for(int i=n-1;i>=0;i--){
            output[count[(arr[i]/exp)%10]-1]=arr[i];
            count[(arr[i]/exp)%10]--;
        }
        for(int i=0;i<n;i++) arr[i]=output[i];
    }

    static void radixSort(int arr[]){
        int m=getMax(arr);
        for(int exp=1;m/exp>0;exp*=10) countingSort(arr, exp);
    }

    public static void main(String args[]){
        int arr[]={170,45,75,90,802,24,2,66};
        radixSort(arr);
        for(int i:arr) System.out.print(i+" ");
    }
}
`,
    python: `def countingSort(arr, exp):
    n = len(arr)
    output = [0]*n
    count = [0]*10
    for i in arr:
        count[(i//exp)%10] += 1
    for i in range(1,10):
        count[i] += count[i-1]
    i = n-1
    while i>=0:
        output[count[(arr[i]//exp)%10]-1] = arr[i]
        count[(arr[i]//exp)%10] -= 1
        i -= 1
    for i in range(n):
        arr[i] = output[i]

def radixSort(arr):
    max1 = max(arr)
    exp = 1
    while max1//exp > 0:
        countingSort(arr, exp)
        exp *= 10

arr = [170,45,75,90,802,24,2,66]
radixSort(arr)
print(arr)
`,
  };

  // Generate steps
  const generateSteps = () => {
    let arr = [...array];
    let allSteps = [];

    const countingSortStep = (arr, exp) => {
      let n = arr.length;
      let output = new Array(n);
      let count = new Array(10).fill(0);

      // Count occurrences
      for (let i = 0; i < n; i++) count[Math.floor(arr[i] / exp) % 10]++;

      // Cumulative count
      for (let i = 1; i < 10; i++) count[i] += count[i - 1];

      // Build output array
      for (let i = n - 1; i >= 0; i--) {
        output[count[Math.floor(arr[i] / exp) % 10] - 1] = arr[i];
        count[Math.floor(arr[i] / exp) % 10]--;
      }

      // Copy to arr
      let before = [...arr];
      for (let i = 0; i < n; i++) arr[i] = output[i];

      allSteps.push({
        exp,
        before,
        after: [...arr],
        action: `Sorted elements by digit place ${exp}.`,
        reason: `Numbers are rearranged according to current digit (LSD to MSD).`,
      });
    };

    // Find max
    let max = Math.max(...arr);
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
      countingSortStep(arr, exp);
    }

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
        <h1 className="text-3xl font-bold mb-6">Radix Sort Visualization</h1>
        <div className="max-w-3xl mx-auto p-6">
        <div className="bg-white/90 dark:bg-slate-800 rounded-2xl shadow-lg p-6 ring-1 ring-slate-200">
        <h1 className="text-2xl font-semibold mb-4">Radix Sort</h1>


        <section className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
        <div>
        <h2 className="font-medium">Definition</h2>
        <p>
        <strong>Radix Sort</strong> is a non-comparative sorting algorithm that sorts numbers
        by processing individual digits. It processes digits from <strong>least significant digit (LSD)</strong> to <strong>most significant digit (MSD)</strong>.
        </p>
        </div>


        <div>
        <h2 className="font-medium">Algorithm Steps</h2>
        <ol className="list-decimal pl-5">
        <li>Find the maximum number to know the number of digits.</li>
        <li>Do counting sort for every digit starting from LSD to MSD.</li>
        <li>Sort elements based on current digit while preserving previous order.</li>
        <li>Repeat until all digits are processed.</li>
        </ol>
        </div>
        </section>
        </div>
        </div>
        {/* Input */}
        <div className="mb-6 flex space-x-2">
          <input
            type="text"
            placeholder="Enter numbers (e.g. 170,45,75)"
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
              className="w-14 h-14 flex items-center justify-center rounded bg-blue-100 border"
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
                Sorting by Digit Place: {step.exp}
              </h2>

              <div className="flex items-center space-x-4 mb-4">
                <div className="flex space-x-2">
                  {step.before.map((num, i) => (
                    <div
                      key={i}
                      className="w-14 h-14 flex items-center justify-center rounded bg-red-100 border"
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
                      className="w-14 h-14 flex items-center justify-center rounded bg-green-100 border"
                    >
                      {num}
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-blue-700 font-semibold">👉 Action: {step.action}</p>
              <p className="text-gray-700">💡 Reason: {step.reason}</p>
            </div>
          ))}
        </div>

        {/* Code Section */}
        <div className="w-full max-w-4xl bg-gray-50 rounded-xl shadow-md p-6 border">
          <h2 className="text-2xl font-bold mb-4">Radix Sort Programs</h2>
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
