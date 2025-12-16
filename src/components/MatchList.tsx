import React from "react";
import type { MatchRecord } from "../types";

interface Props {
  records: MatchRecord[];
  onDelete: (id: string) => void;
}

const formatDate = (value: string) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit"
  });
};

export const MatchList: React.FC<Props> = ({ records, onDelete }) => {
  if (records.length === 0) {
    return (
      <div className="empty-state">
        <p>No matches yet.</p>
        <p>Add your first game using the form above.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Competition</th>
            <th>Match</th>
            <th>Score</th>
            <th>Venue</th>
            <th>Team</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{formatDate(r.date)}</td>
              <td>
                <div className="table-main">{r.competition || "—"}</div>
                {r.category && (
                  <div className="table-subtle">Cat. {r.category}</div>
                )}
              </td>
              <td>
                <div className="table-main">
                  {r.homeTeam} vs {r.awayTeam}
                </div>
              </td>
              <td className="score-cell">
                {r.homeScore} : {r.awayScore}
              </td>
              <td>
                <div className="table-main">{r.venue || "—"}</div>
                {r.city && <div className="table-subtle">{r.city}</div>}
              </td>
              <td>
                <div className="table-subtle">
                  {r.assistants && <span>AR: {r.assistants}</span>}
                  {r.fourthOfficial && (
                    <span>{r.assistants ? " • " : ""}4th: {r.fourthOfficial}</span>
                  )}
                </div>
              </td>
              <td className="actions-cell">
                {r.notes && <span className="badge">Notes</span>}
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => onDelete(r.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};


