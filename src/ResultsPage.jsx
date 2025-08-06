import React, { useEffect, useState } from "react";
import { getHistory } from "./api";
import LeagueSelector from "./LeagueSelector";

export default function ResultsPage() {
    const [selectedLeagueId, setSelectedLeagueId] = useState(null);
    const [games, setGames] = useState([]);
    const [filteredGames, setFilteredGames] = useState([]);
    const [minRound, setMinRound] = useState(1);
    const [maxRound, setMaxRound] = useState(999);

    useEffect(() => {
        if (!selectedLeagueId) {
            setGames([]);
            setFilteredGames([]);
            setMinRound(1);
            setMaxRound(999);
            return;
        }

        getHistory(selectedLeagueId)
            .then((res) => {
                const data = Array.isArray(res) ? res : res.data;
                setGames(data);
                setFilteredGames(data);

                const rounds = data.map((g) => g.round);
                const min = Math.min(...rounds);
                const max = Math.max(...rounds);
                setMinRound(min);
                setMaxRound(max);
            })
            .catch((err) => console.error("שגיאה בטעינת משחקים", err));
    }, [selectedLeagueId]);

    const handleFilter = () => {
        const filtered = games.filter(
            (g) => g.round >= minRound && g.round <= maxRound
        );
        setFilteredGames(filtered);
    };

    return (
        <div>
            <div>
                <h2>History Results</h2>
                <LeagueSelector onSelect={(id) => setSelectedLeagueId(id || null)} />
            </div>

            {games.length > 0 && (
                <div>
                    <div style={{ textAlign: "center" }}>
                        <label>Minimum Round: </label>
                        <input
                            type="number"
                            value={minRound}
                            onChange={(e) => setMinRound(Number(e.target.value))}
                        />
                        <br />
                        <label>Maximum Round: </label>
                        <input
                            type="number"
                            value={maxRound}
                            onChange={(e) => setMaxRound(Number(e.target.value))}
                        />
                        <br />
                        <button
                            style={{ borderColor: "black", margin: 10 }}
                            onClick={handleFilter}
                        >
                            GO
                        </button>
                    </div>
                    <ul>
                        {filteredGames.map((game, idx) => {
                            const homeGoals = game.goals.filter((g) => g.home).length;
                            const awayGoals = game.goals.filter((g) => !g.home).length;
                            return (
                                <li key={idx}>
                                    Round {game.round}: {game.homeTeam.name} {homeGoals} – {awayGoals} {game.awayTeam.name}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}

            {!selectedLeagueId && (
                <p className={"massage"}>
                    Select a league to view results
                </p>
            )}
        </div>
    );
}
