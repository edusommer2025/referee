import React, { useEffect, useMemo, useState } from "react";
import type { MatchRecord } from "./types";
import { MatchForm } from "./components/MatchForm";
import { MatchList } from "./components/MatchList";

const STORAGE_KEY = "referee-match-records-v1";

export const App: React.FC = () => {
  const [records, setRecords] = useState<MatchRecord[]>([]);
  const [search, setSearch] = useState("");
  const [filterYear, setFilterYear] = useState<string>("all");

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as MatchRecord[];
      setRecords(parsed);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  const years = useMemo(() => {
    const unique = new Set<string>();
    records.forEach((r) => {
      if (r.date) {
        unique.add(r.date.slice(0, 4));
      }
    });
    return Array.from(unique).sort().reverse();
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((r) => {
      const matchesSearch =
        !search ||
        [r.homeTeam, r.awayTeam, r.competition, r.city, r.venue]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase());
      const matchesYear =
        filterYear === "all" || (r.date && r.date.startsWith(filterYear));
      return matchesSearch && matchesYear;
    });
  }, [records, search, filterYear]);

  const handleAddRecord = (record: MatchRecord) => {
    setRecords((prev) => [record, ...prev]);
  };

  const handleDeleteRecord = (id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="app-root">
      <div className="gradient-bg" />
      <header className="app-header">
        <div>
          <h1>Referee Match Log</h1>
          <p>Modern arbitration records for all your football games.</p>
        </div>
      </header>

      <main className="app-main">
        <section className="card card-form">
          <div className="card-header">
            <h2>New match</h2>
            <p>Quickly record all important details after the final whistle.</p>
          </div>
          <MatchForm onAdd={handleAddRecord} />
        </section>

        <section className="card card-records">
          <div className="card-header row-between">
            <div>
              <h2>Match history</h2>
              <p>{filteredRecords.length} matches stored on this device.</p>
            </div>
            <div className="filters">
              <input
                className="input"
                placeholder="Search team, competition, city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                className="input"
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
              >
                <option value="all">All years</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <MatchList records={filteredRecords} onDelete={handleDeleteRecord} />
        </section>
      </main>

      <footer className="app-footer">
        <span>Stored locally in your browser. You can safely use it offline.</span>
      </footer>
    </div>
  );
};


