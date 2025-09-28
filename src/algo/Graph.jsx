// DirectedGraphVisualizer.jsx
import React, { useState, useEffect } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

const nodes = [
  { id: "A", x: 100, y: 50 },
  { id: "B", x: 300, y: 50 },
  { id: "C", x: 200, y: 120 },
  { id: "D", x: 50, y: 200 },
  { id: "E", x: 150, y: 200 },
  { id: "F", x: 350, y: 200 },
  { id: "G", x: 250, y: 250 },
];

const edges = [
  ["A", "C"], ["A", "D"], ["A", "E"],
  ["C", "B"], ["C", "F"], ["B", "F"], ["C", "G"], ["F", "G"],
];

const steps = [
  {
    highlightNodes: ["A"], highlightEdges: [],
    explanation: "Step 1: We start our traversal from node A. Think of A as the entry point into the graph. At this moment, only A is considered 'visited'. We haven’t looked at any connections yet."
  },
  {
    highlightNodes: ["A"], highlightEdges: [["A", "C"], ["A", "D"], ["A", "E"]],
    explanation: "Step 2: From node A, we look at all the arrows (edges) going out. A has edges going to nodes C, D, and E. This means if we want to travel further, these are the possible next stops."
  },
  {
    highlightNodes: ["A", "C"], highlightEdges: [["A", "C"], ["A", "D"], ["A", "E"], ["C", "B"], ["C", "F"], ["C", "G"]],
    explanation: "Step 3: Now we move to node C through the edge A → C. From node C, we discover three more arrows going to nodes B, F, and G. This expands the set of nodes we can reach from A."
  },
  {
    highlightNodes: ["A", "C", "B"], highlightEdges: [["A", "C"], ["A", "D"], ["A", "E"], ["C", "B"], ["C", "F"], ["C", "G"], ["B", "F"]],
    explanation: "Step 4: Next, we visit node B using the edge C → B. From B, we see a new arrow leading to F. This shows how traversal follows connections step by step."
  },
  {
    highlightNodes: ["A", "C", "B", "F"], highlightEdges: [["A", "C"], ["A", "D"], ["A", "E"], ["C", "B"], ["C", "F"], ["C", "G"], ["B", "F"], ["F", "G"]],
    explanation: "Step 5: We now move to node F. From F, there is one important outgoing edge that goes to G. F is now marked as visited, and we prepare to visit G next."
  },
  {
    highlightNodes: ["A", "C", "B", "F", "G"], highlightEdges: [["A", "C"], ["A", "D"], ["A", "E"], ["C", "B"], ["C", "F"], ["C", "G"], ["B", "F"], ["F", "G"]],
    explanation: "Step 6: Finally, we reach node G through the edge F → G. At this point, all the nodes that can be reached starting from A have been visited. The traversal is complete."
  }
];


// Programs
const programs = {
  c: `#include <stdio.h>
#define V 7
int adj[V][V] = {
 {0,0,1,1,1,0,0},
 {0,0,0,0,0,1,0},
 {0,1,0,0,0,1,1},
 {0,0,0,0,0,0,0},
 {0,0,0,0,0,0,0},
 {0,0,0,0,0,0,1},
 {0,0,0,0,0,0,0}
};
int main() {
  printf("Adjacency Matrix of Directed Graph:\\n");
  for(int i=0;i<V;i++){
    for(int j=0;j<V;j++){
      printf("%d ", adj[i][j]);
    }
    printf("\\n");
  }
  return 0;
}`,

  cpp: `#include <iostream>
#include <vector>
using namespace std;
int main() {
  int V = 7;
  vector<vector<int>> adj(V);
  adj[0] = {2,3,4};
  adj[2] = {1,5,6};
  adj[1] = {5};
  adj[5] = {6};

  cout << "Adjacency List of Directed Graph:\\n";
  for(int i=0;i<V;i++){
    cout << i << ": ";
    for(int v : adj[i]) cout << v << " ";
    cout << endl;
  }
  return 0;
}`,

  java: `import java.util.*;
class Graph {
  public static void main(String[] args) {
    int V = 7;
    ArrayList<ArrayList<Integer>> adj = new ArrayList<>();
    for(int i=0;i<V;i++) adj.add(new ArrayList<>());

    adj.get(0).addAll(Arrays.asList(2,3,4));
    adj.get(2).addAll(Arrays.asList(1,5,6));
    adj.get(1).add(5);
    adj.get(5).add(6);

    System.out.println("Adjacency List of Directed Graph:");
    for(int i=0;i<V;i++) {
      System.out.println(i+" -> "+adj.get(i));
    }
  }
}`,

  python: `V = 7
adj = {
  0:[2,3,4],
  1:[5],
  2:[1,5,6],
  3:[],
  4:[],
  5:[6],
  6:[]
}
print("Adjacency List of Directed Graph:")
for i in range(V):
    print(i, "->", adj.get(i, []))`
};

export default function DirectedGraphVisualizer() {
  const [currentStep, setCurrentStep] = useState(-1);
  const [selectedLang, setSelectedLang] = useState("c");
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-play effect
  useEffect(() => {
    if (!isPlaying || currentStep >= steps.length - 1) return;
    const timer = setTimeout(() => {
      setCurrentStep((s) => s + 1);
    }, 2000); // 2 seconds per step
    return () => clearTimeout(timer);
  }, [currentStep, isPlaying]);

  const startVisualization = () => {
    setCurrentStep(0);
    setIsPlaying(true);
  };

  const getNode = (id) => nodes.find((n) => n.id === id);
  const activeNodes = currentStep >= 0 ? steps[currentStep].highlightNodes : [];
  const activeEdges = currentStep >= 0 ? steps[currentStep].highlightEdges : [];

  return (
    <><Navbar/>
    <div className="p-6 bg-gray-50 min-h-screen flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">Directed Graph Visualization</h1>

      <button
        onClick={startVisualization}
        className="px-6 py-3 mb-4 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Start Visualization
      </button>

      {/* Graph */}
      <svg width="400" height="300" className="border rounded bg-white mb-6">
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,10 L10,5 z" fill="black" />
          </marker>
        </defs>
        {edges.map(([from, to], idx) => {
          const f = getNode(from);
          const t = getNode(to);
          const isActive = activeEdges.some((e) => e[0] === from && e[1] === to);
          return (
            <line
              key={idx}
              x1={f.x} y1={f.y}
              x2={t.x} y2={t.y}
              stroke={isActive ? "blue" : "black"}
              strokeWidth={isActive ? 4 : 2}
              markerEnd="url(#arrow)"
            />
          );
        })}
        {nodes.map((node) => (
          <circle
            key={node.id}
            cx={node.x} cy={node.y} r="20"
            fill={activeNodes.includes(node.id) ? "blue" : "orange"}
            stroke="black" strokeWidth="2"
          />
        ))}
        {nodes.map((node) => (
          <text
            key={node.id + "-label"}
            x={node.x} y={node.y + 5}
            textAnchor="middle"
            fontWeight="bold"
            fill="white"
          >
            {node.id}
          </text>
        ))}
      </svg>

      {/* Step Panel */}
      <div className="w-11/12 max-w-4xl h-60 overflow-y-scroll p-4 bg-gray-100 rounded shadow mb-6">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className={`p-4 mb-3 rounded shadow ${
              idx === currentStep ? "bg-blue-200 border-2 border-blue-400" : "bg-white"
            }`}
          >
            <strong>Step {idx + 1}:</strong> {step.explanation}
          </div>
        ))}
      </div>

      {/* Code Panel */}
      <div className="w-11/12 max-w-4xl p-6 bg-white border rounded shadow">
        <h2 className="text-xl font-bold mb-4 text-blue-600">Graph Programs</h2>
        <div className="flex space-x-4 mb-4">
          {["c", "cpp", "java", "python"].map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLang(lang)}
              className={`px-4 py-2 rounded font-bold ${
                selectedLang === lang ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="bg-black text-green-400 p-4 rounded h-96 overflow-y-scroll text-sm">
          <pre>{programs[selectedLang]}</pre>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}
