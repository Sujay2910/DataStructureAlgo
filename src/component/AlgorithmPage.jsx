import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

const algorithmsData = [
  { name: "Linear Search", type: "Searching", complexity: "O(n)", description: "Simple search algorithm, checks each element sequentially." },
  { name: "Binary Search", type: "Searching", complexity: "O(log n)", description: "Efficient search for sorted arrays using divide and conquer." },
  { name: "Insertion Sort", type: "Sorting", complexity: "O(n^2)", description: "Sorts array by inserting elements in correct position." },
  { name: "Bubble Sort", type: "Sorting", complexity: "O(n^2)", description: "Repeatedly swaps adjacent elements if they are in wrong order." },
  { name: "Merge Sort", type: "Sorting", complexity: "O(n log n)", description: "Divide and conquer sorting algorithm with stable sorting." },
  { name: "Quick Sort", type: "Sorting", complexity: "O(n log n)", description: "Efficient divide and conquer sorting algorithm." },
  { name: "Stack", type: "Data Structure", complexity: "O(1)", description: "LIFO data structure, push/pop operations." },
  { name: "Queue", type: "Data Structure", complexity: "O(1)", description: "FIFO data structure, enqueue/dequeue operations." },
  { name: "Linked List", type: "Data Structure", complexity: "O(n)", description: "Nodes connected in sequence, dynamic memory allocation." }
];

function AlgorithmPage() {
  const [search, setSearch] = useState("");

  const filteredAlgorithms = algorithmsData.filter(algo =>
    algo.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <><Navbar/>
    <div className="bg-gray-50 min-h-screen px-6 md:px-20 py-12">
      
      {/* Hero */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-indigo-700 mb-4">Explore Algorithms</h1>
        <p className="text-gray-600 text-lg md:text-xl">Learn and understand algorithms step by step with descriptions, types, and complexity.</p>
        <input 
          type="text"
          placeholder="Search algorithm..."
          className="mt-6 px-4 py-3 w-full md:w-1/2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      {/* Algorithm Cards */}
      <section className="grid md:grid-cols-3 gap-8">
        {filteredAlgorithms.map((algo, index) => (
          <div key={index} className="bg-white rounded-3xl shadow-lg p-6 hover:scale-105 transform transition cursor-pointer">
            <h2 className="text-xl font-bold text-indigo-700">{algo.name}</h2>
            <p className="text-gray-500 font-semibold mt-1">{algo.type}</p>
            <p className="text-gray-600 mt-2">{algo.description}</p>
            <p className="mt-3 text-sm text-gray-400">Complexity: {algo.complexity}</p>
          </div>
        ))}
        {filteredAlgorithms.length === 0 && (
          <p className="text-gray-500 col-span-full text-center">No algorithm found!</p>
        )}
      </section>
    </div>
    <Footer/>
    </>
  );
}

export default AlgorithmPage;
