import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function EncryptDecryptVisualizer() {
  const [text, setText] = useState("");
  const [pass, setPass] = useState("");
  const [steps, setSteps] = useState([]);
  const [cipher, setCipher] = useState("");
  const [stepIndex, setStepIndex] = useState(0);
  const [decrypted, setDecrypted] = useState("");
  const [running, setRunning] = useState(false);

  const handleFile = (ev) => {
    const f = ev.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (e) => setText(e.target.result);
    reader.readAsText(f);
  };

  const startEncrypt = async () => {
    if (!text || !pass) return alert("Provide text and passphrase");
    setRunning(true);
    setSteps([]);
    setCipher("");
    setStepIndex(0);
    setDecrypted("");

    try {
      const res = await fetch("http://localhost:5000/encrypt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, passphrase: pass }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error || data.details);
      setCipher(data.ciphertext);
      setSteps(data.steps || []);

      let i = 0;
      const interval = setInterval(() => {
        setStepIndex(i);
        i++;
        if (i >= (data.steps?.length || 0)) {
          clearInterval(interval);
          setRunning(false);
        }
      }, 500);
    } catch (err) {
      alert("Encrypt failed: " + (err.message || err));
      setRunning(false);
    }
  };

  const startDecrypt = async () => {
    if (!cipher || !pass) return alert("Provide ciphertext and passphrase");
    try {
      const res = await fetch("http://localhost:5000/decrypt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ciphertext: cipher, passphrase: pass }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error || data.details);
      setDecrypted(data.plaintext);
    } catch (err) {
      alert("Decrypt failed: " + (err.message || err));
    }
  };

  const downloadCipher = () => {
    if (!cipher) return;
    const blob = new Blob([cipher], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "encrypted.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <><Navbar/>
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 shadow-lg rounded-xl mt-10">
      <h2 className="text-3xl font-bold mb-6 text-center text-indigo-600">
        AES-256-CBC Encryption / Decryption Visualizer
      </h2>
 <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white/90 dark:bg-slate-800 rounded-2xl shadow-lg p-6 ring-1 ring-slate-200">
        <h1 className="text-2xl font-semibold mb-4">AES-256-CBC Encryption / Decryption</h1>

        <section className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
          <div>
            <h2 className="font-medium">Definition</h2>
            <p>
              <strong>AES-256-CBC</strong> is a symmetric key encryption algorithm. It uses a 256-bit key
              and Cipher Block Chaining (CBC) mode for encryption and decryption.
            </p>
            <p>
              Symmetric key means the <strong>same key</strong> is used for both encryption and decryption.
            </p>
          </div>

          <div>
            <h2 className="font-medium">Features</h2>
            <ul className="list-disc pl-5">
              <li>Uses 256-bit key for strong security.</li>
              <li>CBC mode adds an <strong>Initialization Vector (IV)</strong> for randomness.</li>
              <li>Encrypts data in fixed-size blocks (128-bit blocks).</li>
              <li>Widely used in secure communication and file encryption.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-medium">Encryption Steps</h2>
            <ol className="list-decimal pl-5">
              <li>Generate a 256-bit secret key.</li>
              <li>Generate a random 128-bit IV (Initialization Vector).</li>
              <li>Divide plaintext into 128-bit blocks.</li>
              <li>Encrypt each block using AES-256 with CBC mode.</li>
              <li>Combine all encrypted blocks to get the ciphertext.</li>
            </ol>
          </div>

          <div>
            <h2 className="font-medium">Decryption Steps</h2>
            <ol className="list-decimal pl-5">
              <li>Use the same 256-bit key and IV used for encryption.</li>
              <li>Divide ciphertext into 128-bit blocks.</li>
              <li>Decrypt each block using AES-256 with CBC mode.</li>
              <li>Combine all decrypted blocks to recover the plaintext.</li>
            </ol>
          </div>
        </section>
      </div>
    </div>
      {/* Text input & file upload */}
      <div className="mb-6">
        <label className="block mb-2 font-medium text-gray-700">Type text or upload .txt file:</label>
        <textarea
          rows={6}
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text here..."
        />
        <input type="file" accept=".txt" onChange={handleFile} className="mt-2" />
      </div>

      {/* Passphrase & buttons */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <input
          type="password"
          placeholder="Passphrase"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400"
        />
        <button
          onClick={startEncrypt}
          disabled={running}
          className={`px-5 py-3 rounded-lg text-white font-semibold ${
            running ? "bg-gray-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {running ? "Encrypting..." : "Encrypt & Visualize"}
        </button>
        <button
          onClick={startDecrypt}
          disabled={!cipher}
          className={`px-5 py-3 rounded-lg text-white font-semibold ${
            cipher ? "bg-green-600 hover:bg-green-700" : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Decrypt
        </button>
        <button
          onClick={downloadCipher}
          disabled={!cipher}
          className={`px-5 py-3 rounded-lg text-white font-semibold ${
            cipher ? "bg-yellow-600 hover:bg-yellow-700" : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Download Encrypted
        </button>
      </div>

      {/* Encryption Visualization */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">Visualization</h3>
        <div className="border border-gray-300 rounded-lg p-4 bg-white min-h-[150px]">
          <p className="mb-1"><span className="font-semibold">Plaintext length:</span> {text ? text.length : 0} bytes</p>
          <p className="mb-2"><span className="font-semibold">Blocks visualized:</span> {steps.length}</p>
          {steps.length > 0 ? (
            <div>
              <p className="mb-2"><span className="font-semibold">Current block:</span> {stepIndex + 1} / {steps.length}</p>
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">Plain (hex)</h4>
                  <div className="p-3 bg-gray-100 rounded-lg font-mono text-sm break-all">{steps[stepIndex]?.plainHex}</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">Cipher (hex)</h4>
                  <div className="p-3 bg-gray-100 rounded-lg font-mono text-sm break-all">{steps[stepIndex]?.cipherHex}</div>
                </div>
              </div>
            </div>
          ) : <p className="text-gray-500">No steps yet — click encrypt.</p>}
        </div>
      </div>

      {/* Ciphertext & Decrypted */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">Encrypted output (base64)</h3>
        <textarea
          rows={4}
          className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 font-mono break-all"
          value={cipher}
          readOnly
        />
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">Decrypted text</h3>
        <textarea
          rows={4}
          className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 font-mono"
          value={decrypted}
          readOnly
        />
      </div>
    </div>
    <Footer/></>
  );
}
