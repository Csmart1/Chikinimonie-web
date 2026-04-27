"use client";
import React from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, setSearchTerm, placeholder = "Search for your favorite dish..." }) => {
  return (
    <div className="relative max-w-2xl mx-auto w-full mb-12 group">
      {/* Search Icon */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 text-chiki-gold group-focus-within:text-[#1a0502] transition-colors z-10">
        <Search size={18} />
      </div>

      {/* Input Field */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white border border-[#1a0502]/10 rounded-full py-5 pl-16 pr-14 text-sm font-bold text-[#1a0502] placeholder:text-[#1a0502]/30 focus:outline-none focus:ring-2 focus:ring-chiki-gold/20 focus:border-chiki-gold transition-all shadow-sm"
      />

      {/* Clear Button (Only shows when typing) */}
      {searchTerm && (
        <button
          onClick={() => setSearchTerm("")}
          className="absolute right-6 top-1/2 -translate-y-1/2 text-[#1a0502]/30 hover:text-[#ff8a00] transition-colors"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;