"use client";
import React, { useMemo, useState } from "react";

// 🚀 Update the Status type
type Status = "Running Successfully" | "Coming Soon" | "Opening Soon";

type LocationRow = {
  location: string;
  date?: string; // opened date for Running Successfully; opening date for others
  status: Status;
  storeId?: string;
  notes?: string;
};

export default function FranchiseLocations() {
  const rows: LocationRow[] = [
    { location: "Clermont, FL", date: "9-Nov-2025", status: "Opening Soon", storeId: "RCH-015" },
    // 🚀 Updated status value
    { location: "Eden Prairie, MN", date: "1-Nov-2025", status: "Running Successfully", storeId: "RCH-7" },
    
    // 🚀 Updated status value
    { location: "Richmond, KY",   date: "Aug-2025", status: "Running Successfully", storeId: "RCH-014" },
    // 🚀 Updated status value
    { location: "Schaumburg, IL", date: "May-2025", status: "Running Successfully", storeId: "SCH-031" },
    // 🚀 Updated status value
    { location: "Fort Worth, TX", date: "Jan-2025", status: "Running Successfully", storeId: "FWT-022" },

    
    { location: "Colony,TX", status: "Coming Soon" },
    { location: "Grapevine, TX",    status: "Coming Soon" },
    { location: "Naperville, IL",   status: "Coming Soon" },
    { location: "Boston, MA",       status: "Coming Soon" },
  ];

  const [filter, setFilter] = useState<"All" | Status>("All");

  const filtered = useMemo(
    () => (filter === "All" ? rows : rows.filter((r) => r.status === filter)),
    [filter]
  );

  const badge = (status: Status) => {
    // 🚀 Updated case
    switch (status) {
      case "Running Successfully":
        return (
          <span className="inline-flex items-center cursor-pointer rounded-full bg-green-600/20 px-3 py-1 text-xs font-medium text-green-400">
            Running Successfully
          </span>
        );
      case "Opening Soon":
        return (
          <span className="inline-flex items-center cursor-pointer rounded-full bg-yellow-600/20 px-3 py-1 text-xs font-medium text-yellow-400">
            Opening Soon
          </span>
        );
      default: // Handles "Coming Soon"
        return (
          <span className="inline-flex items-center cursor-pointer rounded-full bg-blue-600/20 px-3 py-1 text-xs font-medium text-blue-400">
            Coming Soon
          </span>
        );
    }
  };

  const tabBtn =
    "px-4 py-2 rounded-full text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#1c2421]";

  // 🔁 Dynamic column title:
  // - Running Successfully -> "Opened"
  // - Coming/Opening Soon -> "Opening Date"
  // - All -> "Opened / Opening"
  // 🚀 Updated filter check
  const dateColTitle =
    filter === "Running Successfully"
      ? "Opened"
      : filter === "Coming Soon" || filter === "Opening Soon"
      ? "Opening Date"
      : "Date";

  return (
    <section id="locations" className="bg-[#1c2421] text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight">
            Our Locations
          </h2>

          {/* Tabs */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setFilter("All")}
              className={`${tabBtn} ${filter === "All" ? "bg-white/10 cursor-pointer ring-1 ring-white/10" : "bg-white/5 hover:bg-white/10"}`}
            >
              All
            </button>
            {/* 🚀 Updated filter value and display text */}
            <button
              onClick={() => setFilter("Running Successfully")}
              className={`${tabBtn} ${filter === "Running Successfully" ? "bg-green-600 cursor-pointer text-white ring-1 ring-green-500/60" : "bg-white/5 hover:bg-white/10"}`}
            >
              Running Successfully
            </button>
            <button
              onClick={() => setFilter("Opening Soon")}
              className={`${tabBtn} ${filter === "Opening Soon" ? "bg-yellow-600 cursor-pointer text-white ring-1 ring-yellow-500/60" : "bg-white/5 hover:bg-white/10"}`}
            >
              Opening Soon
            </button>
            <button
              onClick={() => setFilter("Coming Soon")}
              className={`${tabBtn} ${filter === "Coming Soon" ? "bg-blue-600 cursor-pointer text-white ring-1 ring-blue-500/60" : "bg-white/5 hover:bg-white/10"}`}
            >
              Coming Soon
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="mt-8 overflow-x-auto rounded-xl ring-1 ring-white/10">
          <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-3 text-left text-md font-semibold uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-md font-semibold uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-md font-semibold uppercase tracking-wider">{dateColTitle}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filtered.map((r, i) => (
                <tr key={r.location + i} className="hover:bg-white/5">
                  <td className="px-6 py-4 text-md font-medium">{r.location}</td>
                  <td className="px-6 py-4 text-md">{badge(r.status)}</td>
                  <td className="px-6 py-4 text-md">{r.date ?? "—"}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-md text-gray-400">
                    No locations found for this tab.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}