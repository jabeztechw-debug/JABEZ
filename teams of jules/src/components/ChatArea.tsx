"use client";

import React, { useState } from "react";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";
import { Video, Phone, Info, UserPlus } from "lucide-react";

export function ChatArea() {
  const [messages, setMessages] = useState([
    { id: 1, user: "Jane Doe", text: "Hi everyone, how is it going?", time: "10:25 AM" },
    { id: 2, user: "You", text: "Going well! Just finished the prototype.", time: "10:28 AM", isMe: true },
    { id: 3, user: "Jane Doe", text: "See you at the meeting!", time: "10:30 AM" },
  ]);

  const handleSendMessage = (text: string) => {
    const newMessage = {
      id: Date.now(),
      user: "You",
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };
    setMessages([...messages, newMessage]);
  };

  return (
    <main className="flex-1 flex flex-col bg-[#F5F5F5] dark:bg-[#11100F]">
      <div className="h-16 px-6 bg-white dark:bg-[#1B1B1B] border-b border-teams-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium text-xs">
            JD
          </div>
          <h2 className="font-bold">Jane Doe</h2>
        </div>
        <div className="flex items-center gap-5 text-gray-600">
          <button className="hover:text-teams-purple"><Video size={20} /></button>
          <button className="hover:text-teams-purple"><Phone size={18} /></button>
          <button className="hover:text-teams-purple"><UserPlus size={20} /></button>
          <div className="w-px h-6 bg-gray-300" />
          <button className="hover:text-teams-purple"><Info size={20} /></button>
        </div>
      </div>
      
      <MessageList messages={messages} />
      <MessageInput onSendMessage={handleSendMessage} />
    </main>
  );
}
