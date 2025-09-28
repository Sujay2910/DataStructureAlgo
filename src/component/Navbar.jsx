import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


function Navbar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  // Algorithm mapping
  const algoRoutes = {
    "array": "/array",
    "stack": "/stack",
    "queue": "/queue",
    "circular queue": "/circularqueue",
    "priority queue": "/priorityqueue",
    "sorting": "/sorting",
    "insertion sort": "/insertionsort",
    "bubble sort": "/bubblesort",
    "selection sort": "/selectionsort",
    "linear search": "/linear",
    "binary search": "/binary",
    "preorder": "/preorder",
    "inorder": "/inorder",
    "postorder": "/postorder",
    "linked list": "/list",
    "doubly linked list": "/doublylinkedlist",
    "circular linked list": "/circularlinkedlist",
    "graph": "/graph",
    "quick":"/quicksort",
    "radix":"/radixsort",
    "":""
  };

  const handleSearch = (text) => {
    const key = text.toLowerCase().trim();
    if (algoRoutes[key]) {
      navigate(algoRoutes[key]);
      setSuggestions([]);
      setQuery("");
    } else {
      alert("Algorithm not found!");
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 0) {
      const matches = Object.keys(algoRoutes).filter((algo) =>
        algo.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }
  };

  return (
    <div className="navbar bg-gray-500 text-white-900 px-6 shadow-md sticky top-0 z-50">
        {/* Left Section - Dropdown */}
      <div className="navbar-start">
        <div className="dropdown font-semibold">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle hover:bg-indigo-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          </div>

          {/* Dropdown Menu */}
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-white text-black-800  overflow-y-auto max-h-50 rounded-lg z-[1] mt-3 w-56 p-3 shadow-lg "
          >
            <li><a href="/array" className="hover:bg-indigo-100 rounded-md">Array</a></li>
            <li><a href="/stack" className="hover:bg-indigo-100 rounded-md">Stack</a></li>

            {/* Queue Dropdown */}
            <li>
              <details>
                <summary className="cursor-pointer hover:bg-indigo-100 rounded-md">Queue</summary>
                <ul className="pl-4">
                  <li><a href="/queue">Simple Queue</a></li>
                  <li><a href="/circularqueue">Circular Queue</a></li>
                  <li><a href="/priorityqueue">Priority Queue</a></li>
                </ul>
              </details>
            </li>

            {/* Sorting Dropdown */}
            <li>
              <details>
                <summary className="cursor-pointer hover:bg-indigo-100 rounded-md">Sorting</summary>
                <ul className="pl-4">
                  {
                  /*<li><a href="/sorting">Sorting Techniques</a></li>*/}
                  <li><a href="/insertionsort">Insertion Sort</a></li>
                  <li><a href="/bubblesort">Bubble Sort</a></li>
                  <li><a href="/selectionsort">Selection Sort</a></li>
                  <li><a href="/quicksort">Quick Sort</a></li>
                  <li><a href="/radixsort">Radix Sort</a></li>
                </ul>
              </details>
            </li>

            <li><a href="/linear" className="hover:bg-indigo-100 rounded-md">Linear Search</a></li>
            <li><a href="/binary" className="hover:bg-indigo-100 rounded-md">Binary Search</a></li>

            {/* BST Traversal */}
            <li>
              <details>
                <summary className="cursor-pointer hover:bg-indigo-100 rounded-md">BST Traversal</summary>
                <ul className="pl-4">
                  <li><a href="/preorder">Preorder</a></li>
                  <li><a href="/inorder">Inorder</a></li>
                  <li><a href="/postorder">Postorder</a></li>
                </ul>
              </details>
            </li>

            {/* Linked List */}
            <li>
              <details>
                <summary className="cursor-pointer hover:bg-indigo-100 rounded-md">Linked List</summary>
                <ul className="pl-4">
                  <li><a href="/list">Link List</a></li>
                  <li><a href="/doublylinkedlist">Doubly Linked List</a></li>
                  <li><a href="/circularlinkedlist">Circular Link List</a></li>
                </ul>
              </details>
            </li>

            <li><a href="/graph" className="hover:bg-indigo-100 rounded-md">Graph</a></li>
            <li><a href="/bfsgraph" className="hover:bg-indigo-100 rounded-md">BFS Graph</a></li>
            <li><a href="/dfsgraph" className="hover:bg-indigo-100 rounded-md">DFS Graph</a></li>
            <li><a href="/dijkstras" className="hover:bg-indigo-100 rounded-md">Dijkstra's Alogithm</a></li>
            <li><a href="/warshall" className="hover:bg-indigo-100 rounded-md">Floyd Warshall Alogithm</a></li>
            <li><a href="/Astar" className="hover:bg-indigo-100 rounded-md">A* Alogithm</a></li>
            <li><a href="/linearregression" className="hover:bg-indigo-100 rounded-md">Linear Regression</a></li>
            {/*<li><a href="/chatbot" className="hover:bg-indigo-100 rounded-md">Chatbot</a></li>*/}
            <li>
              <details>
                <summary className="cursor-pointer hover:bg-indigo-100 rounded-md">Machine Learning Algorithm</summary>
                <ul className="pl-4">
            <li><a href="/geneticAlgo" className="hover:bg-indigo-100 rounded-md">Genetic Alogithm</a></li>
            <li><a href="/MCTS" className="hover:bg-indigo-100 rounded-md">MCTS Alogithm</a></li>
            <li><a href="/hillclimb" className="hover:bg-indigo-100 rounded-md">HillClimbing</a></li>
            <li><a href="/bellmanford" className="hover:bg-indigo-100 rounded-md">BellmanFord Algorithm</a></li>
            <li><a href="/greedybest" className="hover:bg-indigo-100 rounded-md">GreedyBestFirstSearch</a></li>
                
            <li><a href="/randomforestcluster" className="hover:bg-indigo-100 rounded-md">Random Forest Cluster</a></li>
            <li><a href="/polynomialRegression" className="hover:bg-indigo-100 rounded-md">Polynomial Regression </a></li>
             <li><a href="/knn" className="hover:bg-indigo-100 rounded-md">KNN </a></li>
            <li><a href="/k-means" className="hover:bg-indigo-100 rounded-md">K-Means</a></li>
            <li><a href="/svm" className="hover:bg-indigo-100 rounded-md">SVM</a></li>
            {/*<li><a href="/encryption" className="hover:bg-indigo-100 rounded-md">Encryption</a></li>*/}
                    </ul>
              </details>
            </li>

          </ul>
        </div>

         {/* Company Name */}
        <a href="/" className="text-xl font-bold text-red-900 cursor-pointer">
          🚀 Easy DSA
        </a>
      </div>


      {/* Center Menu */}
      <div className="hidden md:flex gap-6 font-medium">
        <a href="/" className="hover:text-indigo-600">Home</a>
        <a href="/about" className="hover:text-indigo-600">About</a>
        <a href="/services" className="hover:text-indigo-600">Services</a>
        <a href="/contact" className="hover:text-indigo-600">Contact</a>
      </div>

      {/* Right - Search Bar with Dropdown */}
      <div className="relative ml-4 w-64">
        <input
          type="text"
          placeholder="🔍 Search algorithm..."
          value={query}
          onChange={handleInputChange}
          onKeyDown={(e) => e.key === "Enter" && handleSearch(query)}
          className="w-full px-3 py-1 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        {/* Dropdown Suggestions */}
        {suggestions.length > 0 && (
          <ul className="absolute left-0 right-0 mt-1 bg-white border border-gray-300 rounded-md shadow-lg z-50">
            {suggestions.map((s, i) => (
              <li
                key={i}
                className="px-3 py-2 cursor-pointer hover:bg-indigo-100"
                onClick={() => handleSearch(s)}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Navbar;
