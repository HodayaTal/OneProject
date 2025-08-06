import React, { Component } from "react";
import { getHistory } from "./api";
import LeagueSelector from "./LeagueSelector";

class StatsPage extends Component {
    state = {
        selectedLeague: null,
        stats: null,
        error: null,
    };

    componentDidUpdate(prevProps, prevState) {
        const { selectedLeague } = this.state;

        if (selectedLeague === "" && prevState.selectedLeague !== "") {
            this.setState({ stats: null });
            return;
        }

        if (selectedLeague && selectedLeague !== prevState.selectedLeague) {
            getHistory(selectedLeague)
                .then((res) => {
                    const games = res.data;

                    let firstHalf = 0,
                        secondHalf = 0;
                    let earliest = 90,
                        latest = 0;
                    const goalsPerRound = {};

                    games.forEach((g) => {
                        const round = g.round;
                        goalsPerRound[round] = goalsPerRound[round] || 0;

                        g.goals.forEach((goal) => {
                            const min = goal.minute;
                            if (min <= 45) firstHalf++;
                            else secondHalf++;

                            if (min < earliest) earliest = min;
                            if (min > latest) latest = min;

                            goalsPerRound[round]++;
                        });
                    });

                    const entries = Object.entries(goalsPerRound);
                    const maxRound = entries.reduce((a, b) => (a[1] > b[1] ? a : b), [null, 0]);
                    const minRound = entries.reduce((a, b) => (a[1] < b[1] ? a : b), [null, Infinity]);

                    this.setState({
                        stats: { firstHalf, secondHalf, earliest, latest, maxRound, minRound },
                    });
                })
                .catch((err) => {
                    console.error("Error loading statistics", err);
                    this.setState({ stats: null });
                });
        }
    }

    handleLeagueSelect = (leagueId) => {
        this.setState({ selectedLeague: leagueId || "", stats: null, error: null });
    };

    render() {
        const { stats, error } = this.state;

        return (
            <div>
                {error && <p style={{ color: "red" }}>{error}</p>}

                <div style={{ textAlign: "center" }}>
                    <h2>Statistics</h2>
                    <LeagueSelector onSelect={this.handleLeagueSelect} />

                    {!stats && !error && (
                        <p className={"massage"}>Select a league to view statistics</p>
                    )}
                </div>

                {stats && (
                    <ul >
                        <li>Goals first half: {stats.firstHalf}</li>
                        <li>Second half goals: {stats.secondHalf}</li>
                        <li>Earliest goal: {stats.earliest} minute</li>
                        <li>Latest goal: {stats.latest} minute</li>
                        <li>Round with the most goals: {stats.maxRound[0]}</li>
                        <li>Total goals in this round: {stats.maxRound[1]}</li>
                        <li>Round with the fewest goals: {stats.minRound[0]}</li>
                        <li>Total goals in this round: {stats.minRound[1]}</li>
                    </ul>
                )}
            </div>
        );
    }
}

export default StatsPage;
