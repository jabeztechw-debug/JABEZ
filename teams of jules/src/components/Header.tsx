"use client";

import React from "react";
import { Search, MoreHorizontal } from "lucide-react";

export function Header() {
  return (
    <header className="h-12 bg-teams-purple flex items-center justify-between px-4 text-white">
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 flex items-center justify-center">
          <div className="grid grid-cols-3 gap-0.5">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-1 h-1 bg-white rounded-sm" />
            ))}
          </div>
        </div>
        <span className="font-semibold text-sm hidden md:block">Microsoft Teams</span>
      </div>

      <div className="flex-1 max-w-2xl px-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-[#6264A7] hover:bg-[#7274B7] focus:bg-white focus:text-black transition-colors rounded-md py-1.5 pl-10 pr-4 text-sm outline-none placeholder:text-gray-200"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-1 hover:bg-[#5B62C7] rounded">
          <MoreHorizontal size={20} />
        </button>
        <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center font-bold text-sm">
          JD
        </div>
      </div>
    </header>
  );
}
