import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function Linklistdouble() {
  const [list, setList] = useState([]);
  const [value, setValue] = useState("");
  const [pos, setPos] = useState("");
  const [logs, setLogs] = useState([]);
  const [lang, setLang] = useState("c");

  // ---------------- Helper ----------------
  const addLog = (msg, reason) =>
    setLogs((prev) => [`${msg} → ${reason}`, ...prev]);

  // ---------------- Operations ----------------
  const insertEnd = () => {
    if (value === "") return alert("Enter a value!");
    const newNode = { value: parseInt(value), id: Date.now() };
    setList([...list, newNode]);
    addLog(
      `Inserted ${value} at end`,
      "A new node is linked after Tail. Tail’s next points to new node, new node’s prev points to old Tail."
    );
    setValue("");
  };

  const deleteEnd = () => {
    if (list.length === 0) return alert("List is empty!");
    let delValue = list[list.length - 1].value;
    setList(list.slice(0, -1));
    addLog(
      `Deleted node ${delValue} at end`,
      "Tail is removed. The second last node’s next becomes NULL."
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
        "New node added at Head. Head.prev = NULL, Head.next points to old head."
      );
    else if (p === list.length)
      addLog(
        `Inserted ${value} at position ${p}`,
        "New node added at Tail. Tail.next = NULL, Tail.prev points to old Tail."
      );
    else
      addLog(
        `Inserted ${value} at position ${p}`,
        "New node added in middle. Previous node’s next and next node’s prev are updated."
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
        "Head removed. New Head’s prev = NULL."
      );
    else if (p === list.length - 1)
      addLog(
        `Deleted node ${delValue} at position ${p}`,
        "Tail removed. New Tail’s next = NULL."
      );
    else
      addLog(
        `Deleted node ${delValue} at position ${p}`,
        "Node removed in middle. Previous node’s next and next node’s prev updated."
      );

    setPos("");
  };

  // ---------------- Code Snippets ----------------
  const codes = {
    c: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* prev;
    struct Node* next;
};

void insertFront(struct Node** head, int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->prev = NULL;
    newNode->next = *head;
    if (*head != NULL) (*head)->prev = newNode;
    *head = newNode;
}

void insertEnd(struct Node** head, int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = NULL;
    if (*head == NULL) { newNode->prev = NULL; *head = newNode; return; }
    struct Node* temp = *head;
    while (temp->next) temp = temp->next;
    temp->next = newNode;
    newNode->prev = temp;
}

void deleteFront(struct Node** head) {
    if (*head == NULL) return;
    struct Node* temp = *head;
    *head = (*head)->next;
    if (*head) (*head)->prev = NULL;
    free(temp);
}

void deleteEnd(struct Node** head) {
    if (*head == NULL) return;
    if ((*head)->next == NULL) { free(*head); *head = NULL; return; }
    struct Node* temp = *head;
    while (temp->next) temp = temp->next;
    temp->prev->next = NULL;
    free(temp);
}`,
    cpp: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* prev;
    Node* next;
};

void insertFront(Node*& head, int val) {
    Node* newNode = new Node{val, nullptr, head};
    if (head) head->prev = newNode;
    head = newNode;
}

void insertEnd(Node*& head, int val) {
    Node* newNode = new Node{val, nullptr, nullptr};
    if (!head) { head = newNode; return; }
    Node* temp = head;
    while (temp->next) temp = temp->next;
    temp->next = newNode;
    newNode->prev = temp;
}

void deleteFront(Node*& head) {
    if (!head) return;
    Node* temp = head;
    head = head->next;
    if (head) head->prev = nullptr;
    delete temp;
}

void deleteEnd(Node*& head) {
    if (!head) return;
    if (!head->next) { delete head; head = nullptr; return; }
    Node* temp = head;
    while (temp->next) temp = temp->next;
    temp->prev->next = nullptr;
    delete temp;
}`,
    java: `class Node {
    int data;
    Node prev, next;
    Node(int val) { data = val; prev = next = null; }
}
public class DoublyLinkedList {
    Node head;

    void insertFront(int val) {
        Node newNode = new Node(val);
        newNode.next = head;
        if (head != null) head.prev = newNode;
        head = newNode;
    }

    void insertEnd(int val) {
        Node newNode = new Node(val);
        if (head == null) { head = newNode; return; }
        Node temp = head;
        while (temp.next != null) temp = temp.next;
        temp.next = newNode;
        newNode.prev = temp;
    }

    void deleteFront() {
        if (head == null) return;
        head = head.next;
        if (head != null) head.prev = null;
    }

    void deleteEnd() {
        if (head == null) return;
        if (head.next == null) { head = null; return; }
        Node temp = head;
        while (temp.next != null) temp = temp.next;
        temp.prev.next = null;
    }
}`,
    python: `class Node:
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None

class DoublyLinkedList:
    def __init__(self):
        self.head = None

    def insert_front(self, val):
        new_node = Node(val)
        new_node.next = self.head
        if self.head:
            self.head.prev = new_node
        self.head = new_node

    def insert_end(self, val):
        new_node = Node(val)
        if not self.head:
            self.head = new_node
            return
        temp = self.head
        while temp.next:
            temp = temp.next
        temp.next = new_node
        new_node.prev = temp

    def delete_front(self):
        if not self.head: return
        self.head = self.head.next
        if self.head:
            self.head.prev = None

    def delete_end(self):
        if not self.head: return
        if not self.head.next:
            self.head = None
            return
        temp = self.head
        while temp.next:
            temp = temp.next
        temp.prev.next = None`
  };

  return (
    <><Navbar/>
    <div className="p-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">🔗 Doubly Linked List Visualization</h1>

      {/* Info Panel */}
      <div className="w-full max-w-3xl bg-white border rounded-lg shadow p-6 mb-10">
        <h2 className="text-2xl font-bold mb-4">ℹ️ What is a Doubly Linked List?</h2>
        <p className="text-gray-700 mb-3 text-lg leading-relaxed">
          A <b>Doubly Linked List</b> is a linear data structure where each node has 
          three parts: <b>Data</b>, <b>Pointer to Next</b>, and <b>Pointer to Previous</b>.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 text-lg">
          <li><b>Data</b> → Stores the value</li>
          <li><b>Next</b> → Points to the next node</li>
          <li><b>Prev</b> → Points to the previous node</li>
          <li>Allows traversal in both directions.</li>
        </ul>
      </div>

      {/* Inputs */}
      <div className="flex gap-3 mb-6">
        <input type="number" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Value" className="border p-2 rounded" />
        <input type="number" value={pos} onChange={(e) => setPos(e.target.value)} placeholder="Position" className="border p-2 rounded" />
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
                <div className="w-16 h-16 flex items-center justify-center bg-gray-200 text-gray-700">{idx < list.length - 1 ? "Next" : "NULL"}</div>
                <div className="w-16 h-16 flex items-center justify-center bg-gray-300 text-gray-700">{idx > 0 ? "Prev" : "NULL"}</div>
              </div>
            </div>
            {idx < list.length - 1 && (
              <motion.div className="text-2xl font-bold text-gray-700 ml-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>⇄</motion.div>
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
        <h2 className="text-2xl font-bold mb-4">⚡ Doubly Linked List Time Complexity</h2>
        <ul className="list-disc pl-6 space-y-3 text-gray-700 text-lg">
          <li><b>Insert/Delete at Head:</b> O(1)</li>
          <li><b>Insert/Delete at Tail:</b> O(1) (if Tail pointer maintained)</li>
          <li><b>Insert/Delete at Position:</b> O(n)</li>
          <li><b>Search:</b> O(n)</li>
          <li><b>Traverse Both Directions:</b> O(n)</li>
        </ul>
      </div>

      {/* Program Panel */}
      <div className="w-full max-w-3xl bg-white border rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4">💻 Doubly Linked List Code Examples</h2>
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
