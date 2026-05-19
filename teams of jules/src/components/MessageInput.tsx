"use client";

import React, { useState, KeyboardEvent } from "react";
import { Paperclip, Smile, Send, Image as ImageIcon, Type, MoreHorizontal } from "lucide-react";

interface MessageInputProps {
  onSendMessage: (text: string) => void;
}

export function MessageInput({ onSendMessage }: MessageInputProps) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (text.trim()) {
      onSendMessage(text);
      setText("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 bg-white dark:bg-[#1B1B1B] border-t border-teams-border">
      <div className="bg-[#F5F5F5] dark:bg-[#2F2F2F] rounded-lg border border-transparent focus-within:border-teams-purple transition-colors">
        <textarea
          placeholder="Type a message"
          className="w-full bg-transparent p-3 text-sm outline-none resize-none"
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div className="flex items-center justify-between px-3 py-2 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-4 text-gray-500">
            <button className="hover:text-teams-purple"><Type size={18} /></button>
            <button className="hover:text-teams-purple"><Paperclip size={18} /></button>
            <button className="hover:text-teams-purple"><Smile size={18} /></button>
            <button className="hover:text-teams-purple"><ImageIcon size={18} /></button>
            <button className="hover:text-teams-purple"><MoreHorizontal size={18} /></button>
          </div>
          <button 
            onClick={handleSend}
            className="text-teams-purple p-1 hover:bg-gray-200 dark:hover:bg-gray-800 rounded disabled:opacity-50"
            disabled={!text.trim()}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
