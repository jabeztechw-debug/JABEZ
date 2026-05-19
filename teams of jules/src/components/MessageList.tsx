"use client";

import React from "react";

interface Message {
  id: number;
  user: string;
  text: string;
  time: string;
  isMe?: boolean;
}

interface MessageListProps {
  messages: Message[];
}

export function MessageList({ messages }: MessageListProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
      {messages.map((msg) => (
        <div key={msg.id} className={`flex gap-3 ${msg.isMe ? "flex-row-reverse" : ""}`}>
          <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-xs font-bold shrink-0">
            {msg.user === "You" ? "ME" : msg.user.split(" ").map(n => n[0]).join("")}
          </div>
          <div className={`max-w-[70%] ${msg.isMe ? "items-end" : ""}`}>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-sm font-semibold">{msg.user}</span>
              <span className="text-[10px] text-gray-500">{msg.time}</span>
            </div>
            <div className={`p-3 rounded-lg text-sm ${
              msg.isMe ? "bg-[#E2E2F6] text-black" : "bg-white border border-teams-border shadow-sm"
            }`}>
              {msg.text}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
