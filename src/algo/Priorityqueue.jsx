// PriorityQueueVisualizer.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function PriorityQueueVisualizer() {
  const [queue, setQueue] = useState([
    { id: 0, value: 10, priority: 2 },
    { id: 1, value: 20, priority: 1 },
    { id: 2, value: 30, priority: 3 }
  ]);
  const [idCounter, setIdCounter] = useState(3);
  const [input, setInput] = useState("");
  const [priorityInput, setPriorityInput] = useState("");
  const [steps, setSteps] = useState([]);
  const [highlightIndex, setHighlightIndex] = useState(null);
  const [showProgram, setShowProgram] = useState(null);

  const addStep = (log, reason, type = "info") => {
    setSteps((prev) => [...prev, { log, reason, type }]);
  };

  const enqueue = () => {
    if (input === "" || priorityInput === "") {
      addStep("Enqueue failed", "Value or priority is empty", "error");
      return;
    }
    const newElem = { id: idCounter, value: Number(input), priority: Number(priorityInput) };
    setIdCounter(idCounter + 1);
    const newQueue = [...queue, newElem].sort((a, b) => a.priority - b.priority);
    setQueue(newQueue);

    const idx = newQueue.findIndex(el => el.id === newElem.id);
    addStep(
      `Enqueued ${input} with priority ${priorityInput}`,
      `Inserted at position ${idx} based on priority`,
      "success"
    );
    setHighlightIndex(idx);
    setTimeout(() => setHighlightIndex(null), 1000);
    setInput("");
    setPriorityInput("");
  };

  const dequeue = () => {
    if (queue.length === 0) {
      addStep("Dequeue failed", "Queue is empty", "error");
      return;
    }
    const removed = queue[0];
    setQueue(queue.slice(1));
    addStep(
      `Dequeued ${removed.value} with priority ${removed.priority}`,
      "Removed element with highest priority",
      "success"
    );
    setHighlightIndex(0);
    setTimeout(() => setHighlightIndex(null), 1000);
  };

  const peek = () => {
    if (queue.length === 0) {
      addStep("Peek failed", "Queue is empty", "error");
      return;
    }
    addStep(
      `Front element is ${queue[0].value} (priority ${queue[0].priority})`,
      "Peek shows element with highest priority",
      "info"
    );
    setHighlightIndex(0);
    setTimeout(() => setHighlightIndex(null), 1000);
  };

  const checkEmpty = () => {
    addStep(`Queue is ${queue.length === 0 ? "empty" : "not empty"}`, "Checked if queue is empty", "info");
  };

  return (
    <><Navbar/>
    <div className="flex flex-col items-center p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Priority Queue Visualizer</h1>
        <section className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
        <div>
        <h2 className="font-medium">Definition</h2>
        <p>
        A <strong>priority queue</strong> is a special type of queue in which each element
        is associated with a <strong>priority</strong>, and elements are served based on
        their priority rather than just FIFO order.
        </p>
        <p>If two elements have the same priority, they are served according to <strong>FIFO</strong>.</p>
        </div>

        <br></br>
        <div>
        <h2 className="font-medium">Features</h2>
        <ul className="list-disc pl-5">
        <li>Each element has a priority.</li>
        <li>Higher-priority elements are dequeued before lower-priority ones.</li>
        <li>Can be implemented using arrays, linked lists, heaps, or binary search trees.</li>
        </ul>
        </div>


        <div>
        <h2 className="font-medium">Types of Priority Queue</h2>
        <ul className="list-disc pl-5">
        <li><strong>Ascending Priority Queue:</strong> Elements with lowest priority number are dequeued first.</li>
        <li><strong>Descending Priority Queue:</strong> Elements with highest priority number are dequeued first.</li>
        </ul>
        </div>
        </section><br></br>
      {/* Controls */}
      <div className="mb-6 flex flex-col gap-3 items-center">
        <div className="flex gap-2">
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Value"
            className="border px-3 py-2 rounded shadow"
          />
          <input
            type="number"
            value={priorityInput}
            onChange={(e) => setPriorityInput(e.target.value)}
            placeholder="Priority"
            className="border px-3 py-2 rounded shadow"
          />
          <button onClick={enqueue} className="bg-green-500 text-white px-4 py-2 rounded shadow">Enqueue</button>
          <button onClick={dequeue} className="bg-red-500 text-white px-4 py-2 rounded shadow">Dequeue</button>
          <button onClick={peek} className="bg-yellow-500 text-white px-4 py-2 rounded shadow">Peek</button>
          <button onClick={checkEmpty} className="bg-purple-500 text-white px-4 py-2 rounded shadow">IsEmpty</button>
        </div>
      </div>

      {/* Queue Visualization */}
      <h2 className="text-xl font-semibold mb-2">Priority Queue Representation:</h2>
      <div className="flex gap-4 mt-2">
        <AnimatePresence>
          {queue.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className={`w-24 h-28 flex flex-col items-center justify-between font-bold rounded-lg shadow-lg ${
                highlightIndex === idx ? "bg-green-600" : "bg-blue-500"
              } text-white`}
            >
              <div className="mt-4 text-lg">{item.value}</div>
              <div className="text-sm text-yellow-300">Priority: {item.priority}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Panels */}
      <div className="mt-8 w-full max-w-4xl flex flex-col gap-6">
        {/* Step-by-step */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Step-by-Step Explanation:</h2>
          <div className="flex flex-col gap-3">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg shadow-md ${
                  step.type === "success"
                    ? "bg-green-100 border-l-4 border-green-500"
                    : step.type === "error"
                    ? "bg-red-100 border-l-4 border-red-500"
                    : "bg-yellow-100 border-l-4 border-yellow-500"
                }`}
              >
                <p className="font-bold text-gray-800">{step.log}</p>
                <p className="text-sm text-gray-600">{step.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Complexity */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-2">Priority Queue Complexity:</h2>
          <ul className="list-disc pl-5 text-gray-700">
            <li>Enqueue: O(n) (in sorted array)</li>
            <li>Dequeue: O(1)</li>
            <li>Peek/front: O(1)</li>
            <li>IsEmpty: O(1)</li>
          </ul>
        </div>

        {/* Program Buttons */}
        <div className="flex gap-3">
          <button onClick={() => setShowProgram("c")} className="bg-blue-500 text-white px-4 py-2 rounded shadow">C</button>
          <button onClick={() => setShowProgram("cpp")} className="bg-green-500 text-white px-4 py-2 rounded shadow">C++</button>
          <button onClick={() => setShowProgram("java")} className="bg-yellow-500 text-white px-4 py-2 rounded shadow">Java</button>
          <button onClick={() => setShowProgram("python")} className="bg-purple-500 text-white px-4 py-2 rounded shadow">Python</button>
        </div>

        {/* Program Display */}
        {showProgram && (
          <div className="bg-white p-4 rounded-lg shadow-md mt-3">
            <h2 className="text-lg font-semibold mb-2">Priority Queue Program ({showProgram.toUpperCase()}):</h2>
            <pre className="bg-black text-green-400 p-4 rounded-lg overflow-x-auto">
{showProgram==="c" && `#include <stdio.h>
#define SIZE 5
typedef struct { int value, priority; } PQ;
PQ queue[SIZE];
int count=0;

void enqueue(int val,int pri){
    int i=count-1;
    while(i>=0 && queue[i].priority>pri){
        queue[i+1]=queue[i]; i--;
    }
    queue[i+1]=(PQ){val,pri};
    count++;
}
void dequeue(){ if(count>0) printf("Dequeued %d\\n",queue[0].value); for(int i=1;i<count;i++) queue[i-1]=queue[i]; if(count>0) count--; }
int peek(){ return count>0?queue[0].value:-1; }`}
{showProgram==="cpp" && `#include <iostream>
using namespace std;
struct PQ{ int value, priority; };
PQ queue[5]; int count=0;
void enqueue(int val,int pri){
    int i=count-1;
    while(i>=0 && queue[i].priority>pri){ queue[i+1]=queue[i]; i--; }
    queue[i+1]={val,pri}; count++;
}
void dequeue(){ if(count>0) cout<<"Dequeued "<<queue[0].value<<endl; for(int i=1;i<count;i++) queue[i-1]=queue[i]; if(count>0) count--; }
int peek(){ return count>0?queue[0].value:-1; }`}
{showProgram==="java" && `class PQ{ int value, priority; PQ(int v,int p){value=v;priority=p;} }
class PriorityQueue{
    PQ[] queue = new PQ[5]; int count=0;
    void enqueue(int val,int pri){
        int i=count-1;
        while(i>=0 && queue[i].priority>pri){ queue[i+1]=queue[i]; i--; }
        queue[i+1]=new PQ(val,pri); count++;
    }
    void dequeue(){ if(count>0) System.out.println("Dequeued "+queue[0].value); for(int i=1;i<count;i++) queue[i-1]=queue[i]; if(count>0) count--; }
    int peek(){ return count>0?queue[0].value:-1; }
}`}
{showProgram==="python" && `class PQ:
    def __init__(self,value,priority): self.value=value; self.priority=priority
queue=[]

def enqueue(val,pri):
    global queue
    i=len(queue)-1
    while i>=0 and queue[i].priority>pri:
        i-=1
    queue.insert(i+1,PQ(val,pri))

def dequeue():
    if queue: print("Dequeued",queue.pop(0).value)

def peek():
    return queue[0].value if queue else None`}
            </pre>
          </div>
        )}
      </div>
    </div>
    <Footer/>
    </>
  );
}
