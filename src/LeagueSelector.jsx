import React, { useEffect, useState } from 'react';
import { getLeagues } from './api';

export default function LeagueSelector({ onSelect }) {
    const [leagues, setLeagues] = useState([]);

    useEffect(() => {
        getLeagues().then(res => setLeagues(res.data));
    }, []);

    return (
        <div className={"select-league"}>

        <select onChange={(e) => onSelect(e.target.value)} defaultValue="">
            <option value="">Select A League</option>
            {leagues.map(league => (
                <option key={league.id} value={league.id}>{league.name}</option>
            ))}
        </select>
        </div>
    );
}


