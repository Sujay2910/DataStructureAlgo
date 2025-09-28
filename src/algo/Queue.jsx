// QueueVisualizer.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function QueueVisualizer() {
  const [queue, setQueue] = useState([10, 20, 30]);
  const [input, setInput] = useState("");
  const [steps, setSteps] = useState([]);
  const [highlightIndex, setHighlightIndex] = useState(null);
  const [showProgram, setShowProgram] = useState(null); // c, cpp, java, python

  const addStep = (log, reason, type = "info") => {
    setSteps((prev) => [...prev, { log, reason, type }]);
  };

  const enqueue = () => {
    if (input === "") {
      alert("⚠ Enter a value to enqueue");
      addStep("Enqueue failed", "Input is empty, cannot enqueue", "error");
      return;
    }
    const newQueue = [...queue, Number(input)];
    setQueue(newQueue);
    addStep(`Enqueued ${input}`, `Added ${input} at the rear of the queue (FIFO).`, "success");
    setHighlightIndex(newQueue.length - 1);
    setTimeout(() => setHighlightIndex(null), 1000);
    setInput("");
  };

  const dequeue = () => {
    if (queue.length === 0) {
      alert("⚠ Queue Underflow");
      addStep("Dequeue failed", "Queue is empty, nothing to remove", "error");
      return;
    }
    const removed = queue[0];
    const newQueue = queue.slice(1);
    setQueue(newQueue);
    addStep(`Dequeued ${removed}`, `Removed ${removed} from front (FIFO).`, "success");
    setHighlightIndex(0);
    setTimeout(() => setHighlightIndex(null), 1000);
  };

  const peek = () => {
    if (queue.length === 0) {
      alert("⚠ Queue is empty");
      addStep("Peek failed", "Queue is empty, cannot show front", "error");
      return;
    }
    addStep(`Front element is ${queue[0]}`, `Peek operation shows the first element`, "info");
    setHighlightIndex(0);
    setTimeout(() => setHighlightIndex(null), 1000);
  };

  const isEmpty = () => {
    const empty = queue.length === 0;
    addStep(`Queue is ${empty ? "empty" : "not empty"}`, "Checked if queue is empty.", "info");
  };

  return (
    <>
    <Navbar/>
    <div className="flex flex-col items-center p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Queue Visualizer</h1>
      <div>
      <h2 className="font-medium">Definition</h2>
      <p>
      A <strong>queue</strong> is a linear data structure that follows the
      <strong> FIFO (First In, First Out)</strong> principle, i.e., the element inserted first
      is removed first.
      </p>
      </div>


      <div>
      <h2 className="font-medium">Features of Queue</h2>
      <ul className="list-disc pl-5">
      <li>Linear data structure</li>
      <li>Insertion happens at <strong>rear (enqueue)</strong></li>
      <li>Deletion happens at <strong>front (dequeue)</strong></li>
      <li>Works on FIFO principle</li>
      <li>Index shifts as elements are added/removed</li>
      </ul>
      </div>


      <div>
      <h2 className="font-medium">Types of Queue</h2>
      <ol className="list-decimal pl-5">
      <li>Simple Queue → Normal FIFO queue</li>
      <li>Circular Queue → Last position connects to first</li>
      <li>Priority Queue → Elements served by priority</li>
      <li>Double-Ended Queue (Deque) → Insert/delete at both ends</li>
      </ol>
      </div>


      <div>
      <h2 className="font-medium">Operations in Simple Queue</h2>
      <ul className="list-disc pl-5">
      <li><strong>Enqueue(x):</strong> Insert element at rear</li>
      <li><strong>Dequeue():</strong> Remove element from front</li>
      <li><strong>Peek/Front():</strong> Get front element without removing</li>
      <li><strong>IsEmpty():</strong> Check if queue is empty</li>
      <li><strong>IsFull():</strong> Check if queue is full (array implementation)</li>
      </ul>
      </div>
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
          <button onClick={enqueue} className="bg-green-500 text-white px-4 py-2 rounded shadow">
            Enqueue
          </button>
          <button onClick={dequeue} className="bg-red-500 text-white px-4 py-2 rounded shadow">
            Dequeue
          </button>
          <button onClick={peek} className="bg-yellow-500 text-white px-4 py-2 rounded shadow">
            Peek
          </button>
          <button onClick={isEmpty} className="bg-purple-500 text-white px-4 py-2 rounded shadow">
            IsEmpty
          </button>
        </div>
      </div>

      {/* Queue Visualization */}
      <h2 className="text-xl font-semibold mb-2">Queue Representation:</h2>
      <div className="flex gap-4 mt-2">
        <AnimatePresence>
          {queue.map((num, index) => (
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
              <div className="mb-2 text-sm text-yellow-300">
                {index === 0 ? "Front" : index === queue.length - 1 ? "Rear" : `Index ${index}`}
              </div>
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

        {/* Complexity Panel */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-2">Queue Complexity:</h2>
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
          <div className="bg-white p-4 rounded-lg shadow-md mt-3">
            <h2 className="text-lg font-semibold mb-2">Queue Program ({showProgram.toUpperCase()}):</h2>
            <pre className="bg-black text-green-400 p-4 rounded-lg overflow-x-auto">
{showProgram === "c" && `#include <stdio.h>
#include <stdlib.h>
#define MAX 100
int queue[MAX], front = -1, rear = -1;

int isEmpty() { return front == -1; }
int isFull() { return rear == MAX-1; }

void enqueue(int x) {
  if(isFull()) { printf("Queue Overflow\\n"); return; }
  if(front == -1) front = 0;
  queue[++rear] = x;
}

void dequeue() {
  if(isEmpty()) { printf("Queue Underflow\\n"); return; }
  printf("Dequeued %d\\n", queue[front++]);
  if(front > rear) front = rear = -1;
}

int peek() { if(isEmpty()) return -1; else return queue[front]; }

int main() {
  enqueue(10); enqueue(20); enqueue(30);
  dequeue(); printf("%d\\n", peek());
  return 0;
}`}
{showProgram === "cpp" && `#include <iostream>
using namespace std;

#define MAX 100

class Queue {
    int arr[MAX];
    int front, rear;

public:
    Queue() {
        front = -1;
        rear = -1;
    }

    bool isEmpty() {
        return front == -1;
    }

    bool isFull() {
        return rear == MAX - 1;
    }

    void enqueue(int x) {
        if (isFull()) {
            cout << "Queue Overflow" << endl;
            return;
        }
        if (front == -1) front = 0;
        arr[++rear] = x;
        cout << x << " enqueued to queue" << endl;
    }

    void dequeue() {
        if (isEmpty()) {
            cout << "Queue Underflow" << endl;
            return;
        }
        cout << arr[front] << " dequeued from queue" << endl;
        if (front == rear)  // last element
            front = rear = -1;
        else
            front++;
    }

    int peek() {
        if (isEmpty()) {
            cout << "Queue is empty" << endl;
            return -1;
        }
        return arr[front];
    }
};

int main() {
    Queue q;

    q.enqueue(10);
    q.enqueue(20);
    q.enqueue(30);

    cout << "Front element: " << q.peek() << endl;

    q.dequeue();
    cout << "Front element: " << q.peek() << endl;

    cout << "Is queue empty? " << (q.isEmpty() ? "Yes" : "No") << endl;

    return 0;
}`}
{showProgram === "java" && `class Queue {
    private int[] arr;
    private int front, rear, capacity;

    public Queue(int size) {
        arr = new int[size];
        capacity = size;
        front = 0;
        rear = -1;
    }

    public boolean isEmpty() {
        return rear < front;
    }

    public boolean isFull() {
        return rear == capacity - 1;
    }

    public void enqueue(int x) {
        if (isFull()) {
            System.out.println("Queue Overflow");
            return;
        }
        arr[++rear] = x;
        System.out.println(x + " enqueued to queue");
    }

    public void dequeue() {
        if (isEmpty()) {
            System.out.println("Queue Underflow");
            return;
        }
        System.out.println(arr[front++] + " dequeued from queue");
    }

    public int peek() {
        if (isEmpty()) {
            System.out.println("Queue is empty");
            return -1;
        }
        return arr[front];
    }

    public static void main(String[] args) {
        Queue q = new Queue(100);

        q.enqueue(10);
        q.enqueue(20);
        q.enqueue(30);

        System.out.println("Front element: " + q.peek());

        q.dequeue();
        System.out.println("Front element: " + q.peek());

        System.out.println("Is queue empty? " + (q.isEmpty() ? "Yes" : "No"));
    }
}
`}
{showProgram === "python" && `class Queue:
    def __init__(self, capacity):
        self.queue = []
        self.capacity = capacity

    def is_empty(self):
        return len(self.queue) == 0

    def is_full(self):
        return len(self.queue) == self.capacity

    def enqueue(self, x):
        if self.is_full():
            print("Queue Overflow")
            return
        self.queue.append(x)
        print(f"{x} enqueued to queue")

    def dequeue(self):
        if self.is_empty():
            print("Queue Underflow")
            return
        removed = self.queue.pop(0)
        print(f"{removed} dequeued from queue")

    def peek(self):
        if self.is_empty():
            print("Queue is empty")
            return None
        return self.queue[0]


# Example usage
q = Queue(5)

q.enqueue(10)
q.enqueue(20)
q.enqueue(30)

print("Front element:", q.peek())

q.dequeue()
print("Front element:", q.peek())

print("Is queue empty?", "Yes" if q.is_empty() else "No")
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
