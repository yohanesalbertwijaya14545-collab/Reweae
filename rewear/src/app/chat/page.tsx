"use client";

import { useState } from "react";
import { conversations, getProduct } from "@/data/mockData";
import ChatBox from "@/components/ChatBox";

// Halaman Live Chat
export default function ChatPage() {
  const [activeId, setActiveId] = useState(conversations[0].id);
  const active = conversations.find((c) => c.id === activeId)!;
  const product = getProduct(active.productId);

  return (
    <div className="chat-layout">
      <div className="stack">
        <h2>Chat</h2>
        {conversations.map((c) => (
          <button key={c.id} className={`card pad chip ${c.id === activeId ? "on" : ""}`} style={{ width: "100%", textAlign: "left", borderRadius: 14 }} onClick={() => setActiveId(c.id)}>
            <b>{c.with}</b>
            <div style={{ fontSize: 12, opacity: 0.8 }}>{getProduct(c.productId)?.title}</div>
          </button>
        ))}
      </div>
      <div className="stack">
        <h3>{active.with} {product && <span className="muted" style={{ fontSize: 14 }}>· {product.title}</span>}</h3>
        <ChatBox conversation={active} />
      </div>
    </div>
  );
}
