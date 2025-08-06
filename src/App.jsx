import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import TablePage from "./TablePage";
import StatsPage from "./StatsPage";
import ResultsPage from "./ResultsPage";
import TopScorersPage from "./TopScorersPage";
import './App.css';

export default function App() {
    return (
        <Router>
            <div>
                <header>
                    <h1 style={{textAlign:"center"}}>The New ONE</h1>
                    <nav className="nav-bar">
                        <Link to="/">Table Page</Link>
                        <Link to="/results">History Results</Link>
                        <Link to="/top">Top Scorers Table</Link>
                        <Link to="/stats">Statistics</Link>
                    </nav>
                </header>

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<TablePage />} />
                        <Route path="/stats" element={<StatsPage />} />
                        <Route path="/results" element={<ResultsPage />} />
                        <Route path="/top" element={<TopScorersPage />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}
