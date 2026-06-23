"use client";

import { useState } from "react";
import Vapi from "@vapi-ai/web";

const vapi = new Vapi("bcb2555e-9549-4a42-a76f-8520183927e8");

export default function Home() {
  const [status, setStatus] = useState("Ready");

  async function startCall() {
    try {
      setStatus("Connecting...");

      await vapi.start(
        "3a0a0d59-56ab-40b9-90b6-00261b1ec0c8"
      );

      setStatus("Connected");
    } catch (error) {
      console.error(error);
      setStatus("Connection Failed");
    }
  }

  async function endCall() {
    await vapi.stop();
    setStatus("Disconnected");
  }

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">
        Tiger Credit Card AI Onboarding Assistant
      </h1>

      <p className="mb-6">
        Test the AI Voice Agent using the profiles below.
      </p>

      <div className="border rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">
          Test Profiles
        </h2>

        <ul className="space-y-2">
          <li>TEST001 → eKYC Pending</li>
          <li>TEST002 → VKYC Pending</li>
          <li>TEST003 → Activation Pending</li>
          <li>TEST004 → Card Active</li>
        </ul>
      </div>

      <div className="border rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">
          Sample Questions
        </h2>

        <ul className="space-y-2">
          <li>Why should I pay ₹499?</li>
          <li>I already have another credit card.</li>
          <li>Hindi me baat karo.</li>
          <li>Move me to next stage.</li>
        </ul>
      </div>

      <h2 className="text-xl font-bold mb-4">
        Status: {status}
      </h2>

      <div className="flex gap-4">
        <button
          onClick={startCall}
          className="bg-black text-white px-6 py-3 rounded-lg"
        >
          Start Call
        </button>

        <button
          onClick={endCall}
          className="border px-6 py-3 rounded-lg"
        >
          End Call
        </button>
      </div>
    </main>
  );
}