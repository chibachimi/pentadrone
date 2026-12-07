import React from "react";
import { createRoot } from 'react-dom/client';
import { Routes, Route, HashRouter } from 'react-router-dom';
import AboutScreen from "./screens/AboutScreen";
import HomeScreen from "./screens/HomeScreen";
import DiceScreen from "./screens/DiceScreen";
import GamesScreen from "./screens/GamesScreen";
import HelpScreen from "./screens/HelpScreen";
import InitiativeScreen from "./screens/InitiativeScreen";

export default function App() {
    return(
        <HashRouter>
            <Routes>
                 <Route path='/' element={<HomeScreen />} />
                 <Route path='/about' element={<AboutScreen />} />
                 <Route path='/gameslist' element={<GamesScreen />} />
                 <Route path='/initiative' element={<InitiativeScreen />} />
                 <Route path='/dicemenu' element={<DiceScreen />} />
                 <Route path='/help' element={<HelpScreen />} />
            </Routes>
        </HashRouter>
    );
}

const root = createRoot(document.body);
root.render(App());