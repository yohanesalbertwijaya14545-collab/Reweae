"use client";

import { useEffect, useRef, useState } from "react";
import type { Conversation } from "@/data/mockData";

const AUTO_REPLY = "Baik kak, nanti saya kirim foto detailnya ya 😊";

// Kotak chat (tiruan): pesan baru langsung muncul, lalu "penjual" membalas otomatis setelah 0,9 detik.
// Nanti diganti WebSocket / Socket.IO untuk chat sungguhan.
export default function ChatBox({ conversation }: { conversation: Conversation }) {
  const [messages, setMessages] = useState(conversation.messages);
  const [text, setText] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);

  // Ganti percakapan → tampilkan pesan percakapan itu.
  useEffect(() => setMessages(conversation.messages), [conversation]);

  // Setiap ada pesan baru → gulung kotak chat ke bawah.
  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [messages]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const content = text.trim();
    if (!content) return;
    setMessages((current) => [...current, { id: crypto.randomUUID(), from: "me", text: content }]);
    setText("");
    setTimeout(() => {
      setMessages((current) => [...current, { id: crypto.randomUUID(), from: "them", text: AUTO_REPLY }]);
    }, 900);
  };

  return (
    <div className="stack">
      <div className="chatbox" ref={boxRef}>
        {messages.map((m) => (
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
