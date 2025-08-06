import axios from 'axios';

const BASE_URL = 'https://app.seker.live/fm1';

export const getLeagues = () => axios.get(`${BASE_URL}/leagues`);
export const getTeams = (leagueId) => axios.get(`${BASE_URL}/teams/${leagueId}`);
export const getHistory = (leagueId) => axios.get(`${BASE_URL}/history/${leagueId}`);
export const getRound = (leagueId, round) => axios.get(`${BASE_URL}/round/${leagueId}/${round}`);
export const getSquad = (leagueId, teamId) => axios.get(`${BASE_URL}/squad/${leagueId}/${teamId}`);
export const getTeamHistory = (leagueId, teamId) => axios.get(`${BASE_URL}/history/${leagueId}/${teamId}`);
