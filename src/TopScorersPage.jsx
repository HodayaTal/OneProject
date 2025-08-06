import React, { useEffect, useState } from "react";
import { getHistory } from "./api";
import LeagueSelector from "./LeagueSelector";

export default function TopScorersPage() {
    const [selectedLeague, setSelectedLeague] = useState(null);
    const [topScorers, setTopScorers] = useState([]);

    useEffect(() => {
        if (!selectedLeague) {
            setTopScorers([]);
            return;
        }

        getHistory(selectedLeague)
            .then((res) => {
                const data = Array.isArray(res) ? res : res.data;
                const goals = data.flatMap((game) => game.goals || []);

                const scorerMap = new Map();

                goals.forEach((goal) => {
                    const scorer = goal.scorer;
                    if (!scorer) return;

                    const fullName = `${scorer.firstName} ${scorer.lastName}`;
                    const current = scorerMap.get(fullName) || 0;
                    scorerMap.set(fullName, current + 1);
                });

                const sorted = Array.from(scorerMap.entries())
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 3);

                setTopScorers(sorted);
            })
            .catch((err) => console.error("Error while loading", err));
    }, [selectedLeague]);

    return (
        <div>
            <h2>Top Scorers Table</h2>

            <LeagueSelector onSelect={(value) => setSelectedLeague(value || null)} />

            {selectedLeague && topScorers.length > 0 && (
                <ol style={{ textAlign: "left" }}>
                    {topScorers.map(([name, goals], idx) => (
                        <li key={idx}>
                            {name} – {goals} Goals
                        </li>
                    ))}
                </ol>
            )}

            {selectedLeague && topScorers.length === 0 && (
                <p>No goals were found in this league</p>
            )}

            {!selectedLeague && (
                <p className={"massage"}> Select a league to view top scorers
                </p>
            )}
        </div>
    );
}
