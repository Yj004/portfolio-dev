"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { profile } from "@/data/portfolio";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${name || "visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form
      onSubmit={onSubmit}
      className="mt-6 p-4 rounded-xl border border-outline bg-surface-variant space-y-4"
    >
      <h3 className="text-sm font-medium text-text-primary">Send a message</h3>
      <div className="grid sm:grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="px-3 py-2.5 text-sm rounded-lg border border-outline bg-surface text-text-primary outline-none focus:border-google-blue focus:ring-1 focus:ring-google-blue"
        />
        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="px-3 py-2.5 text-sm rounded-lg border border-outline bg-surface text-text-primary outline-none focus:border-google-blue focus:ring-1 focus:ring-google-blue"
        />
      </div>
      <textarea
        placeholder="Your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
        rows={4}
        className="w-full px-3 py-2.5 text-sm rounded-lg border border-outline bg-surface text-text-primary outline-none focus:border-google-blue focus:ring-1 focus:ring-google-blue resize-none"
      />
      <button type="submit" className="google-btn-primary text-sm !py-2 !px-5">
        <Send size={16} />
        Send via email
      </button>
    </form>
  );
}
