"use client";

import { useEffect, useRef, useState } from "react";
import type { Conversation } from "@/data/mockData";

// Live chat (mock). Nanti diganti WebSocket / Socket.IO.
export default function ChatBox({ conversation }: { conversation: Conversation }) {
  const [msgs, setMsgs] = useState(conversation.messages);
  const [text, setText] = useState("");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => setMsgs(conversation.messages), [conversation]);
  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [msgs]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setMsgs((m) => [...m, { id: crypto.randomUUID(), from: "me", text: t }]);
    setText("");
    setTimeout(() => setMsgs((m) => [...m, { id: crypto.randomUUID(), from: "them", text: "Baik kak, nanti saya kirim foto detailnya ya 😊" }]), 900);
  };

  return (
    <div className="stack">
      <div className="chatbox" ref={box}>
        {msgs.map((m) => (
          <div key={m.id} className={`bubble ${m.from === "me" ? "me" : ""}`}>{m.text}</div>
        ))}
      </div>
      <form className="row" onSubmit={send}>
        <input style={{ flex: 1 }} placeholder="Tulis pesan..." value={text} onChange={(e) => setText(e.target.value)} />
        <button>Kirim</button>
      </form>
    </div>
  );
}
