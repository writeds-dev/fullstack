
"use client"
import React, { useMemo, useState } from "react";

type Status = "Successful" | "New Opening";

type LocationRow = {
  location: string;
  opened?: string;
  status: Status;
  storeId?: string;
  notes?: string;
};

export default function FranchiseLocations() {
  const rows: LocationRow[] = [
    // Successful
    { location: "Richmond, VA",   opened: "2021", status: "Successful", storeId: "RCH-014", notes: "Top 10% sales" },
    { location: "Fort Worth, TX", opened: "2022", status: "Successful", storeId: "FWT-022", notes: "High foot traffic" },

    // New Opening (existing)
    { location: "Schaumburg, IL", opened: "2023", status: "Successful", storeId: "SCH-031", notes: "Mall location" },

    // New Opening (added per your request)
    { location: "Atlanta, GA",      status: "New Opening" },
    { location: "Minneapolis, MN",  status: "New Opening" },
    { location: "Grapevine, TX",    status: "New Opening" },
    { location: "Naperville, IL",   status: "New Opening" },
    { location: "Clermont, FL",     status: "New Opening" },
    { location: "Boston, MA",       status: "New Opening" },
  ];

  const [filter, setFilter] = useState<"All" | Status>("All");
  const filtered = useMemo(
    () => (filter === "All" ? rows : rows.filter((r) => r.status === filter)),
    [filter, rows]
  );

  const badge = (status: Status) =>
    status === "Successful" ? (
      <span className="inline-flex items-center cursor-pointer rounded-full bg-green-600/20 px-3 py-1 text-xs font-medium text-green-400">
        Successful
      </span>
    ) : (
      <span className="inline-flex items-center cursor-pointer rounded-full bg-blue-600/20 px-3 py-1 text-xs font-medium text-blue-400">
        New Opening
      </span>
    );

  const tabBtn =
    "px-4 py-2 rounded-full text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#1c2421]";

  return (
    <section id="#locations" className="bg-[#1c2421] text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight">
            Franchise Locations
          </h2>

          {/* Tabs */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilter("All")}
              className={`${tabBtn} ${filter === "All" ? "bg-white/10 cursor-pointer ring-1 ring-white/10" : "bg-white/5 hover:bg-white/10"}`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("Successful")}
              className={`${tabBtn} ${filter === "Successful" ? "bg-green-600 cursor-pointer text-white ring-1 ring-green-500/60" : "bg-white/5 hover:bg-white/10"}`}
            >
              Successful
            </button>
            <button
              onClick={() => setFilter("New Opening")}
              className={`${tabBtn} ${filter === "New Opening" ? "bg-blue-600 cursor-pointer text-white ring-1 ring-blue-500/60" : "bg-white/5 hover:bg-white/10"}`}
            >
              New Openings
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
                <th className="px-6 py-3 text-left text-md font-semibold uppercase tracking-wider">Opened</th>
                <th className="px-6 py-3 text-left text-md font-semibold uppercase tracking-wider">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filtered.map((r, i) => (
                <tr key={r.location + i} className="hover:bg-white/5">
                  <td className="px-6 py-4 text-md font-medium">{r.location}</td>
                  <td className="px-6 py-4 text-md">{badge(r.status)}</td>
                  <td className="px-6 py-4 text-md">{r.opened ?? "—"}</td>
                  <td className="px-6 py-4 text-md text-gray-300">{r.notes ?? "—"}</td>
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
