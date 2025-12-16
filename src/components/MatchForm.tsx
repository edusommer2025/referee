import React, { useState } from "react";
import type { MatchRecord } from "../types";

interface Props {
  onAdd: (record: MatchRecord) => void;
}

export const MatchForm: React.FC<Props> = ({ onAdd }) => {
  const [date, setDate] = useState<string>(
    () => new Date().toISOString().slice(0, 10)
  );
  const [competition, setCompetition] = useState("");
  const [category, setCategory] = useState("");
  const [venue, setVenue] = useState("");
  const [city, setCity] = useState("");
  const [homeTeam, setHomeTeam] = useState("");
  const [awayTeam, setAwayTeam] = useState("");
  const [homeScore, setHomeScore] = useState<number>(0);
  const [awayScore, setAwayScore] = useState<number>(0);
  const [assistants, setAssistants] = useState("");
  const [fourthOfficial, setFourthOfficial] = useState("");
  const [notes, setNotes] = useState("");

  const createId = () =>
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `match-${Date.now()}-${Math.random().toString(16).slice(2)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!homeTeam.trim() || !awayTeam.trim()) {
      return;
    }

    const record: MatchRecord = {
      id: createId(),
      date,
      competition,
      category,
      venue,
      city,
      homeTeam: homeTeam.trim(),
      awayTeam: awayTeam.trim(),
      homeScore,
      awayScore,
      assistants,
      fourthOfficial,
      notes,
      cards: [],
      penalties: []
    };

    onAdd(record);

    setCompetition("");
    setCategory("");
    setVenue("");
    setCity("");
    setHomeTeam("");
    setAwayTeam("");
    setHomeScore(0);
    setAwayScore(0);
    setAssistants("");
    setFourthOfficial("");
    setNotes("");
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="field-group">
        <label>Date</label>
        <input
          type="date"
          className="input"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="field-group">
        <label>Competition</label>
        <input
          className="input"
          placeholder="League, cup, friendly..."
          value={competition}
          onChange={(e) => setCompetition(e.target.value)}
        />
      </div>

      <div className="field-group">
        <label>Category</label>
        <input
          className="input"
          placeholder="U18, Senior, 3rd division..."
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
      </div>

      <div className="field-group">
        <label>Venue</label>
        <input
          className="input"
          placeholder="Stadium or field"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
        />
      </div>

      <div className="field-group">
        <label>City</label>
        <input
          className="input"
          placeholder="City / region"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

      <div className="field-group field-span-2">
        <label>Teams & final score</label>
        <div className="score-row">
          <input
            className="input"
            placeholder="Home team"
            value={homeTeam}
            onChange={(e) => setHomeTeam(e.target.value)}
          />
          <input
            type="number"
            min={0}
            className="input score-input"
            value={homeScore}
            onChange={(e) => setHomeScore(Number(e.target.value || 0))}
          />
          <span className="score-separator">:</span>
          <input
            type="number"
            min={0}
            className="input score-input"
            value={awayScore}
            onChange={(e) => setAwayScore(Number(e.target.value || 0))}
          />
          <input
            className="input"
            placeholder="Away team"
            value={awayTeam}
            onChange={(e) => setAwayTeam(e.target.value)}
          />
        </div>
      </div>

      <div className="field-group">
        <label>Assistants</label>
        <input
          className="input"
          placeholder="Assistant 1, Assistant 2"
          value={assistants}
          onChange={(e) => setAssistants(e.target.value)}
        />
      </div>

      <div className="field-group">
        <label>Fourth official</label>
        <input
          className="input"
          placeholder="Name"
          value={fourthOfficial}
          onChange={(e) => setFourthOfficial(e.target.value)}
        />
      </div>

      <div className="field-group field-span-2">
        <label>Notes</label>
        <textarea
          className="input textarea"
          placeholder="Key incidents, cards, penalties, behavior of teams and staff..."
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <div className="form-actions field-span-2">
        <button type="submit" className="btn-primary">
          Save match
        </button>
        <span className="hint">
          Only stored on this device. You can export later from your browser.
        </span>
      </div>
    </form>
  );
};


