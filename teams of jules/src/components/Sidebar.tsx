"use client";

import React from "react";
import { Bell, MessageSquare, Users, Calendar, Phone, MoreHorizontal, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarItems = [
  { icon: Bell, label: "Activity" },
  { icon: MessageSquare, label: "Chat", active: true },
  { icon: Users, label: "Teams" },
  { icon: Calendar, label: "Calendar" },
  { icon: Phone, label: "Calls" },
];

export function Sidebar({ className }: { className?: string }) {
  return (
    <aside className={cn("w-16 bg-[#EBEBEB] dark:bg-[#201F1F] flex flex-col items-center py-4 border-r border-teams-border", className)}>
      <div className="flex-1 flex flex-col gap-4">
        {sidebarItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              "p-2 rounded-md flex flex-col items-center gap-1 transition-colors hover:text-teams-purple",
              item.active ? "text-teams-purple bg-white dark:bg-[#2F2F2F]" : "text-gray-500"
            )}
          >
            <item.icon size={24} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-4 mt-auto">
        <button className="p-2 text-gray-500 hover:text-teams-purple">
          <LayoutGrid size={24} />
          <span className="text-[10px] font-medium">Apps</span>
        </button>
        <button className="p-2 text-gray-500 hover:text-teams-purple">
          <MoreHorizontal size={24} />
        </button>
      </div>
    </aside>
  );
}
