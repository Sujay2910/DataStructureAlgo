import React, { useState } from "react";
import JSEncrypt from "jsencrypt";
import { motion } from "framer-motion";
import { RiLock2Line, RiLockUnlockLine, RiInformationLine } from "react-icons/ri";

export default function RSALearningModule() {
  const [plaintext, setPlaintext] = useState("");
  const [ciphertext, setCiphertext] = useState("");
  const [decrypted, setDecrypted] = useState("");
  const [step, setStep] = useState(0);

  const jsEncrypt = new JSEncrypt({ default_key_size: 2048 });
  const publicKey = jsEncrypt.getPublicKey();
  const privateKey = jsEncrypt.getPrivateKey();

  const handleEncrypt = () => {
    const encryptor = new JSEncrypt();
    encryptor.setPublicKey(publicKey);
    const encrypted = encryptor.encrypt(plaintext);
    setCiphertext(encrypted);
    setDecrypted("");
    setStep(1); // show encryption step
  };

  const handleDecrypt = () => {
    const decryptor = new JSEncrypt();
    decryptor.setPrivateKey(privateKey);
    const decryptedText = decryptor.decrypt(ciphertext);
    setDecrypted(decryptedText);
    setStep(2); // show decryption step
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">

      {/* 1️⃣ Information Panel */}
      <div className="bg-white/90 dark:bg-slate-800 rounded-2xl shadow-lg p-6 ring-1 ring-slate-200">
        <h1 className="text-3xl font-bold text-blue-600 flex items-center gap-2">
          <RiInformationLine /> RSA Encryption / Decryption
        </h1>
        <p className="mt-2 text-slate-700 dark:text-slate-300">
          RSA is an asymmetric encryption algorithm using a public and private key. 
          Public key encrypts data, private key decrypts it.
        </p>
        <ul className="list-disc pl-5 mt-3 text-slate-700 dark:text-slate-300">
          <li>Asymmetric key: different keys for encryption and decryption</li>
          <li>Security based on factoring large prime numbers</li>
          <li>Used for secure communication and digital signatures</li>
        </ul>
      </div>

      {/* 2️⃣ Smart Visualization */}
      <div className="bg-indigo-50 rounded-xl p-6 shadow hover:shadow-lg transition">
        <h2 className="text-xl font-semibold mb-4">Visualization</h2>
        <div className="flex gap-4">
          <motion.div
            className="w-24 h-12 bg-indigo-400 text-white flex items-center justify-center rounded"
            animate={{ scale: step === 1 ? 1.2 : 1 }}
            transition={{ duration: 0.5 }}
          >
            Plaintext
          </motion.div>
          <motion.div
            className="w-24 h-12 bg-yellow-400 text-white flex items-center justify-center rounded"
            animate={{ scale: step === 1 ? 1.2 : 1 }}
            transition={{ duration: 0.5 }}
          >
            Ciphertext
          </motion.div>
          <motion.div
            className="w-24 h-12 bg-green-400 text-white flex items-center justify-center rounded"
            animate={{ scale: step === 2 ? 1.2 : 1 }}
            transition={{ duration: 0.5 }}
          >
            Decrypted
          </motion.div>
        </div>
      </div>

      {/* 3️⃣ Step-by-Step Explanation */}
      <div className="bg-white/90 dark:bg-slate-800 rounded-xl p-4 shadow">
        <h2 className="text-xl font-semibold mb-2">Step-by-Step</h2>
        <p className="text-slate-700 dark:text-slate-300">
          {step === 0 && "Enter plaintext and click encrypt to start."}
          {step === 1 && "Step 1: Plaintext is encrypted using public key → ciphertext."}
          {step === 2 && "Step 2: Ciphertext is decrypted using private key → decrypted text."}
        </p>
      </div>

      {/* 4️⃣ Real-Time Example */}
      <div className="bg-white/90 dark:bg-slate-800 rounded-xl p-4 shadow space-y-4">
        <h2 className="text-xl font-semibold">Real-Time Example</h2>
        <textarea
          className="w-full p-3 border rounded"
          rows={3}
          placeholder="Enter plaintext"
          value={plaintext}
          onChange={(e) => setPlaintext(e.target.value)}
        />
        <button
          onClick={handleEncrypt}
          className="bg-blue-500 text-white py-2 px-6 rounded hover:bg-blue-600"
        >
          Encrypt
        </button>

        {ciphertext && (
          <div className="p-3 bg-yellow-100 rounded">
            <h3 className="font-semibold text-yellow-800">Ciphertext</h3>
            <p className="break-all">{ciphertext}</p>
            <button
              onClick={handleDecrypt}
              className="mt-2 bg-yellow-600 text-white py-1 px-4 rounded hover:bg-yellow-700"
            >
              Decrypt
            </button>
          </div>
        )}

        {decrypted && (
          <div className="p-3 bg-green-100 rounded">
            <h3 className="font-semibold text-green-800">Decrypted Text</h3>
            <p>{decrypted}</p>
          </div>
        )}
      </div>
    </div>
  );
}
