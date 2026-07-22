import React, { useState } from "react";
import "./App.css";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// -------------------------
// Helper Functions
// -------------------------

const cleanText = (text) => text.toUpperCase();

const mod = (a, m) => ((a % m) + m) % m;

// Multiplicative Inverse
const modInverse = (a, m) => {
  a = mod(a, m);

  for (let x = 1; x < m; x++) {
    if ((a * x) % m === 1) return x;
  }

  return null;
};

// -------------------------
// Caesar Cipher
// -------------------------

const caesarEncrypt = (text) => {
  text = cleanText(text);

  let result = "";

  for (let char of text) {
    if (/[A-Z]/.test(char)) {
      let index = char.charCodeAt(0) - 65;
      result += String.fromCharCode(((index + 3) % 26) + 65);
    } else {
      result += char;
    }
  }

  return result;
};

const caesarDecrypt = (text) => {
  text = cleanText(text);

  let result = "";

  for (let char of text) {
    if (/[A-Z]/.test(char)) {
      let index = char.charCodeAt(0) - 65;
      result += String.fromCharCode(mod(index - 3, 26) + 65);
    } else {
      result += char;
    }
  }

  return result;
};

// -------------------------
// Additive Cipher
// -------------------------

const additiveEncrypt = (text, key) => {
  text = cleanText(text);

  key = Number(key);

  let result = "";

  for (let char of text) {
    if (/[A-Z]/.test(char)) {
      let index = char.charCodeAt(0) - 65;
      result += String.fromCharCode(((index + key) % 26) + 65);
    } else {
      result += char;
    }
  }

  return result;
};

const additiveDecrypt = (text, key) => {
  text = cleanText(text);

  key = Number(key);

  let result = "";

  for (let char of text) {
    if (/[A-Z]/.test(char)) {
      let index = char.charCodeAt(0) - 65;
      result += String.fromCharCode(mod(index - key, 26) + 65);
    } else {
      result += char;
    }
  }

  return result;
};

// -------------------------
// Multiplicative Cipher
// -------------------------

const multiplicativeEncrypt = (text, key) => {
  text = cleanText(text);

  key = Number(key);

  let result = "";

  for (let char of text) {
    if (/[A-Z]/.test(char)) {
      let index = char.charCodeAt(0) - 65;
      result += String.fromCharCode(((index * key) % 26) + 65);
    } else {
      result += char;
    }
  }

  return result;
};

const multiplicativeDecrypt = (text, key) => {
  text = cleanText(text);

  key = Number(key);

  const inverse = modInverse(key, 26);

  if (inverse === null) {
    return "Invalid Key! Multiplicative inverse doesn't exist.";
  }

  let result = "";

  for (let char of text) {
    if (/[A-Z]/.test(char)) {
      let index = char.charCodeAt(0) - 65;
      result += String.fromCharCode(((index * inverse) % 26) + 65);
    } else {
      result += char;
    }
  }

  return result;
};

// -------------------------
// Affine Cipher
// Formula:
// Encryption = (a*x + b)%26
// Decryption = a^-1(x-b)%26
// -------------------------

const affineEncrypt = (text, a, b) => {
  text = cleanText(text);

  a = Number(a);
  b = Number(b);

  let result = "";

  for (let char of text) {
    if (/[A-Z]/.test(char)) {
      let x = char.charCodeAt(0) - 65;
      result += String.fromCharCode(((a * x + b) % 26) + 65);
    } else {
      result += char;
    }
  }

  return result;
};

const affineDecrypt = (text, a, b) => {
  text = cleanText(text);

  a = Number(a);
  b = Number(b);

  const inverse = modInverse(a, 26);

  if (inverse === null) {
    return "Invalid Key! Multiplicative inverse doesn't exist.";
  }

  let result = "";

  for (let char of text) {
    if (/[A-Z]/.test(char)) {
      let y = char.charCodeAt(0) - 65;
      result += String.fromCharCode(
        mod(inverse * (y - b), 26) + 65
      );
    } else {
      result += char;
    }
  }

  return result;
};

// =======================================================
// React Component
// =======================================================

export default function App() {

  const [algorithm, setAlgorithm] = useState("");

  const [mode, setMode] = useState("");

  const [text, setText] = useState("");

  const [key, setKey] = useState("");

  const [a, setA] = useState("");

  const [b, setB] = useState("");

  const [result, setResult] = useState("");

  const [error, setError] = useState("");

  const resetForm = () => {
    setMode("");
    setText("");
    setKey("");
    setA("");
    setB("");
    setResult("");
    setError("");
  };

 const selectAlgorithm = (name) => {
    resetForm();
    setAlgorithm(name);
};


  const handleProcess = () => {

    setError("");

    if (text.trim() === "") {
      setError("Please enter text.");
      return;
    }

    let output = "";

    switch (algorithm) {

      case "Caesar":

        output =
          mode === "Encrypt"
            ? caesarEncrypt(text)
            : caesarDecrypt(text);

        break;

      case "Additive":

        if (key === "") {
          setError("Please enter the key.");
          return;
        }

        output =
          mode === "Encrypt"
            ? additiveEncrypt(text, key)
            : additiveDecrypt(text, key);

        break;

      case "Multiplicative":

        if (key === "") {
          setError("Please enter the key.");
          return;
        }

        output =
          mode === "Encrypt"
            ? multiplicativeEncrypt(text, key)
            : multiplicativeDecrypt(text, key);

        break;

      case "Affine":

        if (a === "" || b === "") {
          setError("Please enter both keys.");
          return;
        }

        output =
          mode === "Encrypt"
            ? affineEncrypt(text, a, b)
            : affineDecrypt(text, a, b);

        break;

      default:
        setError("Please select an algorithm.");
        return;
    }

    setResult(output);
  };
  return (
    <div className="app">

      <div className="overlay">
        <h1 className="name12">Vidyalankar Institue of technology</h1>
        <h3 className="team">TEAM - Om Pawar | Aditya Shinde | Sumit Ghatul | Aditya Dandagvhal</h3>

        <h1 className="title">
          🔐 Monoalphabetic Cryptographic Algorithms
        </h1>

        <p className="subtitle">
          Select an algorithm to perform Encryption or Decryption
        </p>

        {/* ---------------- Algorithm Selection ---------------- */}

        <div className="cardContainer">

          {[
            "Caesar",
            "Additive",
            "Multiplicative",
            "Affine",
          ].map((algo) => (

            <div
              key={algo}
              className={`cipherCard ${
                algorithm === algo ? "activeCard" : ""
              }`}
              onClick={() => selectAlgorithm(algo)}
            >
              <h2>{algo}</h2>

              {algo === "Caesar" && (
                <p>Shift Cipher (Key = 3)</p>
              )}

              {algo === "Additive" && (
                <p>Uses Additive Key</p>
              )}

              {algo === "Multiplicative" && (
                <p>Uses Multiplicative Inverse</p>
              )}

              {algo === "Affine" && (
                <p>(a × x + b) mod 26</p>
              )}

            </div>

          ))}

        </div>

        {/* ---------------- Mode Selection ---------------- */}

        {algorithm !== "" && (

          <div className="glassBox">

            <h2>{algorithm} Cipher</h2>

            <div className="modeButtons">

              <button
                className={
                  mode === "Encrypt"
                    ? "selectedBtn"
                    : ""
                }
                onClick={() => {
                  setMode("Encrypt");
                  setResult("");
                }}
              >
                Encryption
              </button>

              <button
                className={
                  mode === "Decrypt"
                    ? "selectedBtn"
                    : ""
                }
                onClick={() => {
                  setMode("Decrypt");
                  setResult("");
                }}
              >
                Decryption
              </button>

            </div>

          </div>

        )}

        {/* ---------------- Input Form ---------------- */}

        {mode !== "" && (

          <div className="glassBox">

            <label>

              {mode === "Encrypt"
                ? "Plain Text"
                : "Cipher Text"}

            </label>

            <textarea
              rows="4"
              value={text}
              placeholder={
                mode === "Encrypt"
                  ? "Enter Plain Text..."
                  : "Enter Cipher Text..."
              }
              onChange={(e) => setText(e.target.value)}
            />

            {/* Additive & Multiplicative */}

            {(algorithm === "Additive" ||
              algorithm === "Multiplicative") && (

              <>
                <label>Key</label>

                <input
                  type="number"
                  value={key}
                  placeholder="Enter Key"
                  onChange={(e) =>
                    setKey(e.target.value)
                  }
                />
              </>

            )}

            {/* Affine */}

            {algorithm === "Affine" && (

              <>

                <label>Key a</label>

                <input
                  type="number"
                  value={a}
                  placeholder="Multiplicative Key"
                  onChange={(e) =>
                    setA(e.target.value)
                  }
                />

                <label>Key b</label>

                <input
                  type="number"
                  value={b}
                  placeholder="Additive Key"
                  onChange={(e) =>
                    setB(e.target.value)
                  }
                />

              </>

            )}

            {/* Caesar Information */}

            {algorithm === "Caesar" && (

              <div className="infoBox">

                Caesar Cipher uses

                <h3>(Plain Text + 3) % 26</h3>

              </div>

            )}

            {error && (

              <p className="error">
                {error}
              </p>

            )}

            <div className="buttonRow">

              <button
                className="processBtn"
                onClick={handleProcess}
              >
                {mode}
              </button>

              <button
                className="resetBtn"
                onClick={() => {
                  setText("");
                  setKey("");
                  setA("");
                  setB("");
                  setResult("");
                  setError("");
                }}
              >
                Reset
              </button>

            </div>

          </div>

        )}

        {/* ---------------- Result ---------------- */}

        {result !== "" && (

          <div className="resultBox">

            <h2>Result</h2>

            <textarea
              readOnly
              rows="4"
              value={result}
            />

            <button
              className="copyBtn"
              onClick={() => {
                navigator.clipboard.writeText(result);
                alert("Copied Successfully!");
              }}
            >
              📋 Copy Result
            </button>

          </div>

        )}

      </div>

    </div>
  );
}
