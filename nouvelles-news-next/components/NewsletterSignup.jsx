"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [message, setMessage] = useState("");

  async function submit(e) {
    e.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(clean)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    const { error } = await supabase.from("subscribers").insert({ email: clean });
    // 23505 means this email is already on the list, which is fine
    if (error && error.code !== "23505") {
      setStatus("error");
      setMessage("Something went wrong. Please try again in a moment.");
      return;
    }
    setStatus("done");
    setMessage("Thanks! You’re on the list.");
    setEmail("");
  }

  return (
    <>
      <form className="newsletter-form" onSubmit={submit}>
        <input
          type="email"
          placeholder="you@email.com"
          aria-label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Joining…" : "Join"}
        </button>
      </form>
      {status !== "idle" && status !== "loading" && (
        <div className={`newsletter-status ${status === "done" ? "ok" : "err"}`}>
          {message}
        </div>
      )}
    </>
  );
}