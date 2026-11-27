"use client";

import { useState } from "react";
import FeedbackCard from "./FeedbackCard";

export default function TextEditor() {
  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(false);

  async function analyse() {
    setLoading(true);

    const response = await fetch("/api/analyse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text })
    });

    const data = await response.json();

    setFeedback(data.errors);
    setLoading(false);
  }

  return (
    <>
      <textarea
        rows="12"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Écris ton texte..."
      />

      <button onClick={analyse}>
        Analyser
      </button>

      {loading && <p>Analyse en cours...</p>}

      {feedback.map((item, index) => (
        <FeedbackCard
          key={index}
          data={item}
        />
      ))}
    </>
  );
}
