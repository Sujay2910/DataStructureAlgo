import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function LinkedListVisualizer() {
  const [list, setList] = useState([]);
  const [value, setValue] = useState("");
  const [pos, setPos] = useState("");
  const [logs, setLogs] = useState([]);
  const [lang, setLang] = useState("c"); // default language for code panel

  // ---------------- Helper ----------------
  const addLog = (msg, reason) =>
    setLogs((prev) => [`${msg} → ${reason}`, ...prev]);

  // ---------------- Linked List Operations ----------------
  const insertEnd = () => {
    if (value === "") return alert("Enter a value!");
    const newNode = { value: parseInt(value), id: Date.now() };
    setList([...list, newNode]);
    addLog(
      `Inserted ${value} at end`,
      "A new node is added after the current Tail. The Tail pointer now points to this new node."
    );
    setValue("");
  };

  const deleteEnd = () => {
    if (list.length === 0) return alert("List is empty!");
    let delValue = list[list.length - 1].value;
    setList(list.slice(0, -1));
    addLog(
      `Deleted node ${delValue} at end`,
      "The last node is removed. The Tail pointer moves back to the previous node."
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
        "The new node is placed at the start. It becomes the Head of the list."
      );
    else if (p === list.length)
      addLog(
        `Inserted ${value} at position ${p}`,
        "The new node is added at the end. It becomes the Tail of the list."
      );
    else
      addLog(
        `Inserted ${value} at position ${p}`,
        "The new node is inserted between two nodes. The previous node now points to this new node."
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
        "The first node is removed. The Head pointer now points to the next node."
      );
    else if (p === list.length - 1)
      addLog(
        `Deleted node ${delValue} at position ${p}`,
        "The last node is removed. The Tail pointer moves back to the previous node."
      );
    else
      addLog(
        `Deleted node ${delValue} at position ${p}`,
        "The node is removed from the middle. The previous node’s link skips it and points to the next node."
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

// Insert at beginning
void insertFront(struct Node** head, int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = *head;
    *head = newNode;
}

// Insert at end
void insertEnd(struct Node** head, int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = NULL;
    if (*head == NULL) { *head = newNode; return; }
    struct Node* temp = *head;
    while (temp->next != NULL) temp = temp->next;
    temp->next = newNode;
}

// Delete at beginning
void deleteFront(struct Node** head) {
    if (*head == NULL) return;
    struct Node* temp = *head;
    *head = (*head)->next;
    free(temp);
}

// Delete at end
void deleteEnd(struct Node** head) {
    if (*head == NULL) return;
    if ((*head)->next == NULL) { free(*head); *head = NULL; return; }
    struct Node* temp = *head;
    while (temp->next->next != NULL) temp = temp->next;
    free(temp->next);
    temp->next = NULL;
}
int main() {
    struct Node* head = NULL;
    insertFront(&head, 10);
    insertEnd(&head, 20);
    deleteFront(&head);
    deleteEnd(&head);
    return 0;
}`,
    cpp: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

// Insert at front
void insertFront(Node*& head, int val) {
    Node* newNode = new Node{val, head};
    head = newNode;
}

// Insert at end
void insertEnd(Node*& head, int val) {
    Node* newNode = new Node{val, nullptr};
    if (!head) { head = newNode; return; }
    Node* temp = head;
    while (temp->next) temp = temp->next;
    temp->next = newNode;
}

// Delete at front
void deleteFront(Node*& head) {
    if (!head) return;
    Node* temp = head;
    head = head->next;
    delete temp;
}

// Delete at end
void deleteEnd(Node*& head) {
    if (!head) return;
    if (!head->next) { delete head; head = nullptr; return; }
    Node* temp = head;
    while (temp->next->next) temp = temp->next;
    delete temp->next;
    temp->next = nullptr;
}
int main() {
    Node* head = nullptr;
    insertFront(head, 10);
    insertEnd(head, 20);
    deleteFront(head);
    deleteEnd(head);
    return 0;
}`,
    java: `class Node {
    int data;
    Node next;
    Node(int val) { data = val; next = null; }
}
public class LinkedList {
    Node head;

    void insertFront(int val) {
        Node newNode = new Node(val);
        newNode.next = head;
        head = newNode;
    }

    void insertEnd(int val) {
        Node newNode = new Node(val);
        if (head == null) { head = newNode; return; }
        Node temp = head;
        while (temp.next != null) temp = temp.next;
        temp.next = newNode;
    }

    void deleteFront() {
        if (head != null) head = head.next;
    }

    void deleteEnd() {
        if (head == null) return;
        if (head.next == null) { head = null; return; }
        Node temp = head;
        while (temp.next.next != null) temp = temp.next;
        temp.next = null;
    }

    public static void main(String[] args) {
        LinkedList ll = new LinkedList();
        ll.insertFront(10);
        ll.insertEnd(20);
        ll.deleteFront();
        ll.deleteEnd();
    }
}`,
    python: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def insert_front(self, val):
        new_node = Node(val)
        new_node.next = self.head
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

    def delete_front(self):
        if self.head:
            self.head = self.head.next

    def delete_end(self):
        if not self.head: return
        if not self.head.next:
            self.head = None
            return
        temp = self.head
        while temp.next.next:
            temp = temp.next
        temp.next = None

ll = LinkedList()
ll.insert_front(10)
ll.insert_end(20)
ll.delete_front()
ll.delete_end()`
  };

  return (
    <><Navbar/>
    <div className="p-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">🔗 Linked List Visualization</h1>

      
      {/* Info Panel */}
      <div className="w-full max-w-3xl bg-white border rounded-lg shadow p-6 mb-10">
        <h2 className="text-2xl font-bold mb-4">ℹ️ What is a Linked List?</h2>
        <p className="text-gray-700 mb-3 text-lg leading-relaxed">
          A <b>Linked List</b> is a linear data structure where elements 
          (called <b>nodes</b>) are connected using pointers.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 text-lg">
          <li>Each <b>node</b> has two parts: <br/> 🔹 <b>Data</b> → stores value <br/> 🔹 <b>Next</b> → pointer to next node</li>
          <li>The <b>Head</b> points to the first node.</li>
          <li>The <b>Tail</b> points to the last node (next = NULL).</li>
          <li>Nodes are not stored in continuous memory like arrays.</li>
        </ul>
        <p className="text-gray-700 mt-4 text-lg">
          <b>Types:</b> Singly Linked List, Doubly Linked List, Circular Linked List
        </p>
      </div>


      {/* Inputs */}
      <div className="flex gap-3 mb-6">
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Value"
          className="border p-2 rounded"
        />
        <input
          type="number"
          value={pos}
          onChange={(e) => setPos(e.target.value)}
          placeholder="Position"
          className="border p-2 rounded"
        />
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
                <div className="w-16 h-16 flex items-center justify-center bg-gray-200 text-gray-700">{idx < list.length - 1 ? "Addr" : "NULL"}</div>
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
        <h2 className="text-2xl font-bold mb-4">⚡ Linked List Time Complexity</h2>
        <ul className="list-disc pl-6 space-y-3 text-gray-700 text-lg">
          <li><b>Insert at Head:</b> O(1) → Always constant time</li>
          <li><b>Insert at Tail:</b> O(1) if Tail pointer is maintained, else O(n)</li>
          <li><b>Insert at Position:</b> O(n) → Need to traverse</li>
          <li><b>Delete at Head:</b> O(1)</li>
          <li><b>Delete at Tail:</b> O(n)</li>
          <li><b>Delete at Position:</b> O(n)</li>
          <li><b>Search:</b> O(n)</li>
        </ul>
      </div>

      {/* Program Panel */}
      <div className="w-full max-w-3xl bg-white border rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4">💻 Linked List Code Examples</h2>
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
