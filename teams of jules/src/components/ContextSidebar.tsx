"use client";

import React from "react";
import { Filter, Edit } from "lucide-react";
import { cn } from "@/lib/utils";

const chats = [
  { id: 1, name: "Jane Doe", lastMessage: "See you at the meeting!", time: "10:30 AM", unread: true },
  { id: 2, name: "Project X Team", lastMessage: "The design looks great.", time: "9:15 AM", unread: false },
  { id: 3, name: "John Smith", lastMessage: "Can you review the doc?", time: "Yesterday", unread: false },
];

export function ContextSidebar() {
  return (
    <div className="w-80 flex flex-col bg-white dark:bg-[#1B1B1B] border-r border-teams-border">
      <div className="p-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">Chat</h2>
        <div className="flex gap-2">
          <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
            <Filter size={18} />
          </button>
          <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
            <Edit size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={cn(
              "px-4 py-3 flex gap-3 hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer",
              chat.id === 1 && "bg-gray-100 dark:bg-gray-800"
            )}
          >
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium shrink-0">
              {chat.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline">
                <h3 className={cn("text-sm font-semibold truncate", chat.unread && "font-bold")}>
                  {chat.name}
                </h3>
                <span className="text-[10px] text-gray-500">{chat.time}</span>
              </div>
              <p className={cn("text-xs text-gray-500 truncate", chat.unread && "text-black dark:text-white font-medium")}>
                {chat.lastMessage}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
