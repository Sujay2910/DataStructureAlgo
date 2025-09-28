import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function StackVisualizer() {
  const [stack, setStack] = useState([]);
  const [logs, setLogs] = useState([]);
  const stepRef = useRef(0);
  const demoOps = [
    { type: "push", value: "10" },
    { type: "push", value: "20" },
    { type: "push", value: "30" },
    { type: "pop" },
    { type: "push", value: "40" }
  ];

  const [lang, setLang] = useState("c");

  // Reset + autoplay
  useEffect(() => {
    setStack([]);
    setLogs([]);
    stepRef.current = 0;

    const interval = setInterval(() => {
      if (stepRef.current < demoOps.length) {
        runStep(demoOps[stepRef.current]);
        stepRef.current++;
      } else {
        clearInterval(interval);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const runStep = (op) => {
    if (op.type === "push") {
      setStack((prev) => {
        const newStack = [...prev, op.value];
        setLogs((logs) => [
          ...logs,
          `Step ${stepRef.current + 1}: Push ${op.value} → Insert at Top (index ${newStack.length - 1}).`
        ]);
        return newStack;
      });
    } else if (op.type === "pop") {
      setStack((prev) => {
        if (prev.length === 0) return prev;
        const popped = prev[prev.length - 1];
        const newStack = prev.slice(0, -1);
        setLogs((logs) => [
          ...logs,
          `Step ${stepRef.current + 1}: Pop ${popped} → Remove from Top (index ${prev.length - 1}).`
        ]);
        return newStack;
      });
    }
  };

  // Code snippets
  const codes = {
    c: `#include <stdio.h>
#define MAX 5
int stack[MAX], top=-1;
void push(int x){ if(top==MAX-1) printf("Overflow\\n"); else stack[++top]=x; }
void pop(){ if(top==-1) printf("Underflow\\n"); else printf("Popped %d\\n", stack[top--]); }
int main(){
  push(10); push(20); push(30); pop(); push(40);
  for(int i=0;i<=top;i++) printf("%d ", stack[i]);
  return 0;
}`,
    cpp: `#include <iostream>
#define MAX 5
using namespace std;
int stack[MAX], top=-1;
void push(int x){ if(top==MAX-1) cout<<"Overflow\\n"; else stack[++top]=x; }
void pop(){ if(top==-1) cout<<"Underflow\\n"; else cout<<"Popped "<<stack[top--]<<"\\n"; }
int main(){
  push(10); push(20); push(30); pop(); push(40);
  for(int i=0;i<=top;i++) cout<<stack[i]<<" ";
  return 0;
}`,
    java: `class Stack {
  static final int MAX = 5;
  int top=-1, arr[] = new int[MAX];
  void push(int x){ if(top==MAX-1) System.out.println("Overflow"); else arr[++top]=x; }
  void pop(){ if(top==-1) System.out.println("Underflow"); else System.out.println("Popped "+arr[top--]); }
  public static void main(String[] args){
    Stack s = new Stack();
    s.push(10); s.push(20); s.push(30); s.pop(); s.push(40);
    for(int i=0;i<=s.top;i++) System.out.print(s.arr[i]+" ");
  }
}`,
    python: `stack = []
def push(x): stack.append(x)
def pop():
    if not stack: print("Underflow")
    else: print("Popped", stack.pop())

push(10); push(20); push(30); pop(); push(40)
print("Stack:", stack)`
  };

  return (
    <>
    <Navbar/>
    <div className="p-6 flex flex-col md:flex-row gap-6">
      {/* Visualization */}
      <div className="flex-1 flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-4">📚 Stack Visualization</h2>
        <div className="border-4 border-gray-700 w-32 h-96 flex flex-col-reverse items-center relative">
          {stack.map((val, idx) => (
            <motion.div
              key={idx}
              layout
              className="w-28 h-12 bg-blue-500 text-white flex items-center justify-center mb-1 rounded-md shadow-md"
            >
              {val}
              {idx === stack.length - 1 && (
                <div className="absolute -right-20 text-red-600 font-bold">
                  ⬅ Top (index {idx})
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Logs */}
        <div className="mt-4 w-full max-w-md bg-gray-100 p-3 rounded shadow h-40 overflow-y-auto">
          <h3 className="font-bold mb-2">📜 Step-by-step Reasoning</h3>
          {logs.map((log, i) => (
            <p key={i} className="text-sm text-gray-700">
              {log}
            </p>
          ))}
        </div>
      </div>

      {/* Information + Code */}
      <div className="flex-1 space-y-4">
        <h2 className="text-2xl font-bold">ℹ️ About Stack</h2>
        <p className="text-gray-700">
          A <b>Stack</b> is a linear data structure following{" "}
          <b>LIFO (Last In First Out)</b>.  
          The last inserted element is removed first.  
          The <b>Top pointer</b> always points to the most recent element.
        </p>

        {/* Images */}
        <div className="space-y-3">
          <img
            src="https://media.geeksforgeeks.org/wp-content/uploads/20250708173723170760/push232.webp"
            alt="Stack"
            className="rounded shadow h-40 w-40"
          />
          <img
            src="https://media.geeksforgeeks.org/wp-content/uploads/20240606180844/Push-Operation-in-Stack-(1).webp"
            alt="Push Operation"
            className="rounded shadow h-40 w-40"
          />
          <img
            src="https://media.geeksforgeeks.org/wp-content/uploads/20240606180943/Pop-Operation-in-Stack-(1).webp"
            alt="Pop Operation"
            className="rounded shadow h-40 w-40"
          />
        </div>

        {/* Complexity */}
        <div className="bg-gray-100 p-3 rounded shadow">
          <h3 className="font-bold">⏳ Time Complexity</h3>
          <ul className="list-disc ml-6">
            <li>Push: O(1)</li>
            <li>Pop: O(1)</li>
            <li>Peek (Top): O(1)</li>
          </ul>
          <h3 className="font-bold mt-2">💾 Space Complexity</h3>
          <p>O(n), where n is the max stack size</p>
        </div>

        {/* Code Section */}
        <div className="mt-6">
          <h3 className="font-bold mb-2">💻 Programs in C, C++, Java, Python</h3>
          <div className="flex gap-2 mb-2">
            {["c", "cpp", "java", "python"].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 rounded ${
                  lang === l ? "bg-green-600 text-white" : "bg-gray-200"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <pre className="bg-black text-green-300 p-3 rounded max-h-64 overflow-y-auto text-sm">
            <code>{codes[lang]}</code>
          </pre>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}
