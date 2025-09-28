// CircularQueueVisualizer.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function CircularQueueVisualizer() {
  const size = 5; // max size of circular queue
  const [queue, setQueue] = useState(Array(size).fill(null));
  const [front, setFront] = useState(-1);
  const [rear, setRear] = useState(-1);
  const [input, setInput] = useState("");
  const [steps, setSteps] = useState([]);
  const [highlightIndex, setHighlightIndex] = useState(null);
  const [showProgram, setShowProgram] = useState(null);

  const addStep = (log, reason, type = "info") => {
    setSteps((prev) => [...prev, { log, reason, type }]);
  };

  const isFull = () => (front === (rear + 1) % size);
  const isEmpty = () => (front === -1);

  const enqueue = () => {
    if (input === "" || isNaN(input)) {
      alert("Invalid input! Please enter a valid number.");
      addStep("Enqueue failed", "Input is empty or invalid", "error");
      return;
    }
    if (isFull()) {
      alert("Queue Overflow! Cannot enqueue.");
      addStep("Queue Overflow", "Cannot enqueue, queue is full", "error");
      return;
    }

    setQueue((prevQueue) => {
      const newQueue = [...prevQueue];
      setRear((prevRear) => {
        const newRear = (prevRear + 1) % size;
        newQueue[newRear] = Number(input);
        if (front === -1) setFront(0);
        addStep(`Enqueued ${input}`, `Added ${input} at rear ${newRear}`, "success");
        setHighlightIndex(newRear);
        setTimeout(() => setHighlightIndex(null), 1000);
        return newRear;
      });
      return newQueue;
    });
    setInput("");
  };

  const dequeue = () => {
    if (isEmpty()) {
      alert("Queue Underflow! Cannot dequeue.");
      addStep("Queue Underflow", "Cannot dequeue, queue is empty", "error");
      return;
    }

    setQueue((prevQueue) => {
      const removed = prevQueue[front];
      const newQueue = [...prevQueue];
      newQueue[front] = null;
      if (front === rear) {
        setFront(-1);
        setRear(-1);
      } else {
        setFront((prevFront) => (prevFront + 1) % size);
      }
      addStep(`Dequeued ${removed}`, `Removed element from front`, "success");
      setHighlightIndex(front);
      setTimeout(() => setHighlightIndex(null), 1000);
      return newQueue;
    });
  };

  const peek = () => {
    if (isEmpty()) {
      alert("Queue is empty! Cannot peek.");
      addStep("Peek failed", "Queue is empty", "error");
      return;
    }
    addStep(`Front element is ${queue[front]}`, "Peek shows front element", "info");
    setHighlightIndex(front);
    setTimeout(() => setHighlightIndex(null), 1000);
  };

  const checkEmpty = () => {
    addStep(`Queue is ${isEmpty() ? "empty" : "not empty"}`, "Checked if queue is empty", "info");
  };

  return (
    <><Navbar/>
    <div className="flex flex-col items-center p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Circular Queue Visualizer</h1>
      <section className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
      <div>
      <h2 className="font-medium">Definition</h2>
      <p>
      A <strong>circular queue</strong> is a linear data structure in which the last
      position is connected back to the first position to form a circle.
      </p>
      <p>It works on the <strong>FIFO (First In First Out)</strong> principle.</p>
      <p>Solves the problem of wasted space in simple queues.</p>
      </div>


      <div>
      <h2 className="font-medium">Features</h2>
      <ul className="list-disc pl-5">
      <li>The queue wraps around in a circular manner.</li>
      <li>Uses modulus (%) operator for position calculation.</li>
      <li>Efficient memory utilization compared to simple queue.</li>
      </ul>
      </div>


      <div>
      <h2 className="font-medium">Operations</h2>
      <ul className="list-disc pl-5">
      <li><strong>Enqueue(x):</strong> Insert element at <code>rear = (rear + 1) % SIZE</code></li>
      <li><strong>Dequeue():</strong> Remove element from <code>front = (front + 1) % SIZE</code></li>
      <li><strong>IsFull():</strong> <code>(front == (rear + 1) % SIZE)</code></li>
      <li><strong>IsEmpty():</strong> <code>(front == -1)</code></li>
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
          <button onClick={enqueue} className="bg-green-500 text-white px-4 py-2 rounded shadow">Enqueue</button>
          <button onClick={dequeue} className="bg-red-500 text-white px-4 py-2 rounded shadow">Dequeue</button>
          <button onClick={peek} className="bg-yellow-500 text-white px-4 py-2 rounded shadow">Peek</button>
          <button onClick={checkEmpty} className="bg-purple-500 text-white px-4 py-2 rounded shadow">IsEmpty</button>
        </div>
      </div>

      {/* Queue Visualization */}
      <h2 className="text-xl font-semibold mb-2">Circular Queue Representation:</h2>
      <div className="flex gap-4 mt-2">
        <AnimatePresence>
          {queue.map((num, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className={`w-20 h-24 flex flex-col items-center justify-between font-bold rounded-lg shadow-lg ${
                highlightIndex === idx ? "bg-green-600" : "bg-blue-500"
              } text-white`}
            >
              <div className="mt-4 text-lg">{num !== null ? num : "-"}</div>
              <div className="w-full border-t border-white"></div>
              <div className="mb-2 text-sm text-yellow-300">
                {idx === front && !isEmpty() ? "Front" :
                 idx === rear && !isEmpty() ? "Rear" : idx}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Step-by-step panel */}
      <div className="mt-8 w-full max-w-4xl flex flex-col gap-6">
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
          <h2 className="text-lg font-semibold mb-2">Circular Queue Complexity:</h2>
          <ul className="list-disc pl-5 text-gray-700">
            <li>Enqueue at rear: O(1)</li>
            <li>Dequeue from front: O(1)</li>
            <li>Peek/front: O(1)</li>
            <li>IsEmpty: O(1)</li>
            <li>Search: O(n)</li>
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
          <div className="bg-white p-4 rounded-lg shadow-md mt-3 w-full overflow-auto">
            <h2 className="text-lg font-semibold mb-2">Circular Queue Program ({showProgram.toUpperCase()}):</h2>
            <pre className="bg-black text-green-400 p-4 rounded-lg overflow-x-auto">
{showProgram === "c" && `#include <stdio.h>
#define SIZE 5
int queue[SIZE], front=-1, rear=-1;

int isEmpty(){ return front==-1; }
int isFull(){ return (rear+1)%SIZE == front; }

void enqueue(int x){
  if(isFull()){ printf("Overflow\\n"); return; }
  if(front==-1) front=0;
  rear = (rear+1)%SIZE;
  queue[rear]=x;
}

void dequeue(){
  if(isEmpty()){ printf("Underflow\\n"); return; }
  printf("Dequeued %d\\n", queue[front]);
  if(front==rear) front=rear=-1;
  else front=(front+1)%SIZE;
}

int peek(){ return isEmpty()? -1 : queue[front]; }

int main(){
  enqueue(10); enqueue(20); enqueue(30);
  dequeue(); printf("%d\\n", peek());
  return 0;
}`}
{showProgram === "cpp" && `#include <iostream>
using namespace std;
#define SIZE 5
class CircularQueue {
    int arr[SIZE], front=-1, rear=-1;
public:
    bool isEmpty(){ return front==-1; }
    bool isFull(){ return (rear+1)%SIZE==front; }
    void enqueue(int x){
        if(isFull()){ cout<<"Overflow\\n"; return; }
        if(front==-1) front=0;
        rear=(rear+1)%SIZE;
        arr[rear]=x;
    }
    void dequeue(){
        if(isEmpty()){ cout<<"Underflow\\n"; return; }
        cout<<"Dequeued "<<arr[front]<<"\\n";
        if(front==rear) front=rear=-1;
        else front=(front+1)%SIZE;
    }
    int peek(){ return isEmpty()?-1:arr[front]; }
};
int main(){
    CircularQueue q;
    q.enqueue(10); q.enqueue(20); q.enqueue(30);
    q.dequeue(); cout<<q.peek()<<"\\n";
    return 0;
}`}
{showProgram === "java" && `class CircularQueue {
    private int[] arr;
    private int front, rear, capacity;
    public CircularQueue(int size){
        arr = new int[size]; front=-1; rear=-1; capacity=size;
    }
    boolean isEmpty(){ return front==-1; }
    boolean isFull(){ return (rear+1)%capacity==front; }
    void enqueue(int x){
        if(isFull()){ System.out.println("Overflow"); return; }
        if(front==-1) front=0;
        rear=(rear+1)%capacity;
        arr[rear]=x;
    }
    void dequeue(){
        if(isEmpty()){ System.out.println("Underflow"); return; }
        System.out.println("Dequeued "+arr[front]);
        if(front==rear) front=rear=-1;
        else front=(front+1)%capacity;
    }
    int peek(){ return isEmpty()?-1:arr[front]; }

    public static void main(String[] args){
        CircularQueue q = new CircularQueue(5);
        q.enqueue(10); q.enqueue(20); q.enqueue(30);
        q.dequeue(); System.out.println(q.peek());
    }
}`}
{showProgram === "python" && `class CircularQueue:
    def __init__(self, size):
        self.queue = [None]*size
        self.front = -1
        self.rear = -1
        self.size = size

    def is_empty(self): return self.front==-1
    def is_full(self): return (self.rear+1)%self.size==self.front

    def enqueue(self, x):
        if self.is_full(): print("Overflow"); return
        if self.front==-1: self.front=0
        self.rear = (self.rear+1)%self.size
        self.queue[self.rear]=x

    def dequeue(self):
        if self.is_empty(): print("Underflow"); return
        print(f"Dequeued {self.queue[self.front]}")
        if self.front==self.rear: self.front=self.rear=-1
        else: self.front=(self.front+1)%self.size

    def peek(self):
        if self.is_empty(): return None
        return self.queue[self.front]

q = CircularQueue(5)
q.enqueue(10); q.enqueue(20); q.enqueue(30)
q.dequeue(); print(q.peek())
`}
            </pre>
          </div>
        )}
      </div>
    </div>
    <Footer/>
    </>
  );
}
