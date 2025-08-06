import React, { useState, useEffect } from "react";
import LeagueSelector from "./LeagueSelector";
import {
    getTeams,
    getHistory,
    getSquad,
    getTeamHistory,
} from "./api";

export default function TablePage() {
    const [leagueId, setLeagueId] = useState(null);
    const [teams, setTeams] = useState([]);
    const [games, setGames] = useState([]);
    const [table, setTable] = useState([]);

    const [selectedTeamId, setSelectedTeamId] = useState(null);
    const [squad, setSquad] = useState([]);
    const [teamGames, setTeamGames] = useState([]);


    useEffect(() => {
        if (!leagueId) {
            setTeams([]);
            setGames([]);
            setTable([]);
            setSelectedTeamId(null);
            setSquad([]);
            setTeamGames([]);
            return;
        }

        Promise.all([getTeams(leagueId), getHistory(leagueId)])
            .then(([teamsRes, historyRes]) => {
                setTeams(teamsRes.data);
                setGames(historyRes.data);
                setSelectedTeamId(null);
                setSquad([]);
                setTeamGames([]);
            })
            .catch((err) => console.error("Error", err));
    }, [leagueId]);

    useEffect(() => {
        if (!teams.length || !games.length) return;

        const teamMap = {};
        teams.forEach((team) => {
            teamMap[Number(team.id)] = {
                id: team.id,
                name: team.name,
                goalsFor: 0,
                goalsAgainst: 0,
                points: 0,
            };
        });

        games.forEach((game) => {
            const homeId = game.homeTeam?.id;
            const awayId = game.awayTeam?.id;

            const home = teamMap[Number(homeId)];
            const away = teamMap[Number(awayId)];

            if (!home || !away) return;

            const homeGoals = game.goals.filter((g) => g.home).length;
            const awayGoals = game.goals.filter((g) => !g.home).length;

            home.goalsFor += homeGoals;
            home.goalsAgainst += awayGoals;

            away.goalsFor += awayGoals;
            away.goalsAgainst += homeGoals;

            if (homeGoals > awayGoals) home.points += 3;
            else if (homeGoals < awayGoals) away.points += 3;
            else {
                home.points += 1;
                away.points += 1;
            }
        });

        const sorted = Object.values(teamMap).sort((a, b) => {
            const pointDiff = b.points - a.points;
            if (pointDiff !== 0) return pointDiff;

            const goalDiff = (b.goalsFor - b.goalsAgainst) - (a.goalsFor - a.goalsAgainst);
            return goalDiff !== 0 ? goalDiff : a.name.localeCompare(b.name);
        });

        setTable(sorted);
    }, [teams, games]);

    useEffect(() => {
        if (!selectedTeamId || !leagueId) return;

        const teamId = Number(selectedTeamId);

        getSquad(leagueId, teamId)
            .then((res) => setSquad(res.data))
            .catch(() => setSquad([]));

        getTeamHistory(leagueId, teamId)
            .then((res) => setTeamGames(res.data))
            .catch(() => setTeamGames([]));
    }, [selectedTeamId, leagueId]);

    return (
        <div>
            <div>
                <h2>Table Page</h2>
                <LeagueSelector onSelect={setLeagueId} />
            </div>

            {!leagueId && (
                <p className={"massage"}>Select a league to view the table </p>
            )}

            {leagueId && (
                <>
                    <p className={"massage"}>
                        {!selectedTeamId && "Click a team row to see players and match history"}
                    </p>

                    <table className={"league-table"}>
                        <thead>
                        <tr>
                            <th>Number</th>
                            <th>Team</th>
                            <th>Points</th>
                            <th>Goal Difference</th>
                        </tr>
                        </thead>
                        <tbody>
                        {table.map((team, idx) => (
                            <tr
                                key={team.id}
                                style={{
                                    color:
                                        idx === 0
                                            ? "blue"
                                            : idx >= table.length - 3
                                                ? "red"
                                                : "black",
                                    cursor: "pointer",
                                }}
                                onClick={() => setSelectedTeamId(team.id)}
                            >
                                <td>{idx + 1}</td>
                                <td>{team.name}</td>
                                <td>{team.points}</td>
                                <td>{team.goalsFor - team.goalsAgainst}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </>
            )}

            {selectedTeamId && (
                <div><br />
                    <h2>
                        {teams.find((t) => t.id === selectedTeamId)?.name}
                    </h2>

                    <h3>Players:</h3>
                    <ul>
                        {squad.length > 0 ? (
                            squad.map((player, idx) => (
                                <li key={idx}>
                                    {player.firstName} {player.lastName}
                                </li>
                            ))
                        ) : (
                            <li>Players not found</li>
                        )}
                    </ul>

                    <h3>History Games:</h3>
                    <ul>
                        {teamGames.length > 0 ? (
                            teamGames.map((game, idx) => {
                                const homeGoals = game.goals.filter(g => g.home).length;
                                const awayGoals = game.goals.filter(g => !g.home).length;
                                return (
                                    <li key={idx}>
                                        {game.homeTeam.name} {homeGoals} – {awayGoals} {game.awayTeam.name}
                                    </li>
                                );
                            })
                        ) : (
                            <li>Games not found</li>
                        )}
                    </ul>
                </div>
            )}

        </div>
    );
}
