import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function Linklistcircular() {
  const [list, setList] = useState([]);
  const [value, setValue] = useState("");
  const [pos, setPos] = useState("");
  const [logs, setLogs] = useState([]);
  const [lang, setLang] = useState("c");

  // ---------------- Helper ----------------
  const addLog = (msg, reason) =>
    setLogs((prev) => [`${msg} → ${reason}`, ...prev]);

  // ---------------- Circular Linked List Operations ----------------
  const insertEnd = () => {
    if (value === "") return alert("Enter a value!");
    const newNode = { value: parseInt(value), id: Date.now() };
    setList([...list, newNode]);
    addLog(
      `Inserted ${value} at end`,
      "A new node is added after Tail. Tail now points back to Head to maintain circular property."
    );
    setValue("");
  };

  const deleteEnd = () => {
    if (list.length === 0) return alert("List is empty!");
    let delValue = list[list.length - 1].value;
    setList(list.slice(0, -1));
    addLog(
      `Deleted node ${delValue} at end`,
      "The Tail node is removed. The previous node becomes new Tail and points back to Head."
    );
  };

  const insertAtPos = () => {
    if (value === "" || pos === "") return alert("Enter value & position!");
    let p = parseInt(pos);
    if (p < 0 || p > list.length) return alert("Invalid position!");

    const newNode = { value: parseInt(value), id: Date.now() };
    let newList = [...list];
    newList.splice(p, 0, newNode);
    setList(newList);

    if (p === 0)
      addLog(
        `Inserted ${value} at position ${p}`,
        "Node inserted at Head. Tail still points back to Head."
      );
    else if (p === list.length)
      addLog(
        `Inserted ${value} at position ${p}`,
        "Node inserted at Tail. Tail points back to Head."
      );
    else
      addLog(
        `Inserted ${value} at position ${p}`,
        "Node inserted in between. Circular property maintained."
      );

    setValue("");
    setPos("");
  };

  const deleteAtPos = () => {
    if (pos === "") return alert("Enter position!");
    let p = parseInt(pos);
    if (p < 0 || p >= list.length) return alert("Invalid position!");

    let delValue = list[p].value;
    let newList = [...list];
    newList.splice(p, 1);
    setList(newList);

    if (p === 0)
      addLog(
        `Deleted node ${delValue} at position ${p}`,
        "Head is removed. Tail now points to new Head."
      );
    else if (p === list.length - 1)
      addLog(
        `Deleted node ${delValue} at position ${p}`,
        "Tail is removed. Previous node becomes new Tail and points to Head."
      );
    else
      addLog(
        `Deleted node ${delValue} at position ${p}`,
        "Middle node removed. Circular property still maintained."
      );

    setPos("");
  };

  // ---------------- Code Snippets ----------------
  const codes = {
    c: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* head = NULL;

void insertEnd(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    if (head == NULL) {
        head = newNode;
        newNode->next = head;
        return;
    }
    struct Node* temp = head;
    while (temp->next != head) temp = temp->next;
    temp->next = newNode;
    newNode->next = head;
}

void deleteEnd() {
    if (head == NULL) return;
    if (head->next == head) { free(head); head = NULL; return; }
    struct Node* temp = head;
    while (temp->next->next != head) temp = temp->next;
    free(temp->next);
    temp->next = head;
}

int main() {
    insertEnd(10);
    insertEnd(20);
    deleteEnd();
    return 0;
}`,
    cpp: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

Node* head = nullptr;

void insertEnd(int val) {
    Node* newNode = new Node{val, nullptr};
    if (!head) { head = newNode; newNode->next = head; return; }
    Node* temp = head;
    while (temp->next != head) temp = temp->next;
    temp->next = newNode;
    newNode->next = head;
}

void deleteEnd() {
    if (!head) return;
    if (head->next == head) { delete head; head = nullptr; return; }
    Node* temp = head;
    while (temp->next->next != head) temp = temp->next;
    delete temp->next;
    temp->next = head;
}

int main() {
    insertEnd(10);
    insertEnd(20);
    deleteEnd();
    return 0;
}`,
    java: `class Node {
    int data;
    Node next;
    Node(int val) { data = val; next = null; }
}

public class CircularLinkedList {
    Node head = null;

    void insertEnd(int val) {
        Node newNode = new Node(val);
        if (head == null) {
            head = newNode;
            newNode.next = head;
            return;
        }
        Node temp = head;
        while (temp.next != head) temp = temp.next;
        temp.next = newNode;
        newNode.next = head;
    }

    void deleteEnd() {
        if (head == null) return;
        if (head.next == head) { head = null; return; }
        Node temp = head;
        while (temp.next.next != head) temp = temp.next;
        temp.next = head;
    }

    public static void main(String[] args) {
        CircularLinkedList cl = new CircularLinkedList();
        cl.insertEnd(10);
        cl.insertEnd(20);
        cl.deleteEnd();
    }
}`,
    python: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class CircularLinkedList:
    def __init__(self):
        self.head = None

    def insert_end(self, val):
        new_node = Node(val)
        if not self.head:
            self.head = new_node
            new_node.next = self.head
            return
        temp = self.head
        while temp.next != self.head:
            temp = temp.next
        temp.next = new_node
        new_node.next = self.head

    def delete_end(self):
        if not self.head: return
        if self.head.next == self.head:
            self.head = None
            return
        temp = self.head
        while temp.next.next != self.head:
            temp = temp.next
        temp.next = self.head

cl = CircularLinkedList()
cl.insert_end(10)
cl.insert_end(20)
cl.delete_end()`
  };

  return (
    <><Navbar/>
    <div className="p-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">🔄 Circular Linked List Visualization</h1>

      {/* Info Panel */}
      <div className="w-full max-w-3xl bg-white border rounded-lg shadow p-6 mb-10">
        <h2 className="text-2xl font-bold mb-4">ℹ️ What is a Circular Linked List?</h2>
        <p className="text-gray-700 mb-3 text-lg leading-relaxed">
          A <b>Circular Linked List</b> is a variation of linked list where the <b>last node points back to the Head</b>.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 text-lg">
          <li>Last node’s <b>next</b> points to Head.</li>
          <li>Traversal can start from any node.</li>
          <li>Can be <b>singly</b> or <b>doubly</b> circular.</li>
        </ul>
      </div>

      {/* Inputs */}
      <div className="flex gap-3 mb-6">
        <input type="number" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Value" className="border p-2 rounded"/>
        <input type="number" value={pos} onChange={(e) => setPos(e.target.value)} placeholder="Position" className="border p-2 rounded"/>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button onClick={insertEnd} className="bg-green-500 text-white px-4 py-2 rounded-lg shadow">Insert End</button>
        <button onClick={deleteEnd} className="bg-red-500 text-white px-4 py-2 rounded-lg shadow">Delete End</button>
        <button onClick={insertAtPos} className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow">Insert @ Pos</button>
        <button onClick={deleteAtPos} className="bg-orange-500 text-white px-4 py-2 rounded-lg shadow">Delete @ Pos</button>
      </div>

      {/* Visualization */}
      <div className="flex items-center gap-6 flex-wrap mb-10">
        {list.map((node, idx) => (
          <motion.div key={node.id} className="flex items-center" initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-col items-center">
              {idx === 0 && <div className="text-sm text-green-600">Head</div>}
              {idx === list.length - 1 && <div className="text-sm text-red-600">Tail</div>}
              <div className="flex border-2 border-gray-600 rounded-lg overflow-hidden shadow-lg">
                <div className="w-16 h-16 flex items-center justify-center bg-blue-400 text-white font-bold">{node.value}</div>
                <div className="w-16 h-16 flex items-center justify-center bg-gray-200 text-gray-700">{idx < list.length - 1 ? "Addr" : "Head"}</div>
              </div>
            </div>
            {idx < list.length - 1 && (
              <motion.div className="text-2xl font-bold text-gray-700 ml-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>→</motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Logs Panel */}
      <div className="w-full max-w-3xl bg-gray-100 border rounded-lg shadow p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">📜 Operations Log</h2>
        <ul className="list-disc pl-6 space-y-2 max-h-72 overflow-y-auto text-lg">
          {logs.length === 0 && <li className="text-gray-500">No operations yet...</li>}
          {logs.map((log, i) => (<li key={i} className="text-gray-700 leading-snug">{log}</li>))}
        </ul>
      </div>

      {/* Complexity Panel */}
      <div className="w-full max-w-3xl bg-white border rounded-lg shadow p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">⚡ Circular Linked List Time Complexity</h2>
        <ul className="list-disc pl-6 space-y-3 text-gray-700 text-lg">
          <li><b>Insert at Head:</b> O(1)</li>
          <li><b>Insert at Tail:</b> O(n) unless Tail pointer maintained</li>
          <li><b>Insert at Position:</b> O(n)</li>
          <li><b>Delete at Head:</b> O(1)</li>
          <li><b>Delete at Tail:</b> O(n)</li>
          <li><b>Delete at Position:</b> O(n)</li>
          <li><b>Search:</b> O(n)</li>
        </ul>
      </div>

      {/* Program Panel */}
      <div className="w-full max-w-3xl bg-white border rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4">💻 Circular Linked List Code Examples</h2>
        <div className="flex gap-4 mb-4">
          <button onClick={() => setLang("c")} className="px-4 py-2 bg-gray-700 text-white rounded-lg">C</button>
          <button onClick={() => setLang("cpp")} className="px-4 py-2 bg-gray-700 text-white rounded-lg">C++</button>
          <button onClick={() => setLang("java")} className="px-4 py-2 bg-gray-700 text-white rounded-lg">Java</button>
          <button onClick={() => setLang("python")} className="px-4 py-2 bg-gray-700 text-white rounded-lg">Python</button>
        </div>
        <pre className="bg-black text-green-400 p-6 rounded-lg text-base overflow-x-auto max-h-[600px]">
          {codes[lang]}
        </pre>
      </div>
    </div>
    <Footer/>
    </>
  );
}
