"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

// components
import { Input } from "@/components/ui/input";

// 3rd aprty
import { Search, X } from "lucide-react";

export function JobSearchInput() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [search, setSearch] = useState(searchParams.get("search") || "");

  // Keep input in sync with URL
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  const handleSearchSubmit = () => {
    const params = new URLSearchParams(searchParams.toString());

    if (search.trim()) {
      params.set("search", search.trim());
    } else {
      params.delete("search");
    }

    // DO NOT reset page here (you explicitly want to keep page=2)
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <form
      className="relative w-full flex items-center"
      onSubmit={(e) => {
        e.preventDefault();
        handleSearchSubmit();
      }}
    >
      <Input
        type="search"
        value={search}
        placeholder="Company, role, or skill"
        onChange={(e) => setSearch(e.target.value)}
        className="relative w-full pl-8 placeholder:text-sm"
      />

      <Search size={16} className="absolute left-2 text-muted-foreground" />

      {search && (
        <X
          className="absolute right-11.5 w-4 h-4 text-muted-foreground hover:text-black dark:hover:text-white transition"
          onClick={() => {
            setSearch("");
            const params = new URLSearchParams(searchParams.toString());
            params.delete("search");
            router.push(`${pathname}?${params.toString()}`);
          }}
        />
      )}

      <button
        type="submit"
        aria-label="Search jobs"
        className="absolute top-0 right-0 bottom-0 px-3 font-bold flex items-center justify-center rounded-tr-md rounded-br-md bg-brand text-white dark:text-background hover:bg-brand-hover"
      >
        <Search size={16} />
      </button>
    </form>
  );
}
