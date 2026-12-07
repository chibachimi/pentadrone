import React, { useEffect, useState } from "react";
import { GameAccordion } from "../data_comps/GameAccordion";
import HomeButton from "../nav_props/HomeButton";
import { GameNode } from "../../game_data/game";
import { loadGamesHandler } from "../../bridge-functions";

export default function GamesScreen() {
    const [games, setGames] = useState<GameNode[] | null>(null);
    useEffect(() => {
        loadGamesHandler().then(lgs => setGames(lgs.map(lg => ({ ...lg, id: crypto.randomUUID() }))));
    }, []);

    const onDelete = (id: string) => {
        setGames(prev => prev?.filter(game => game.id !== id) ?? null);
    }

     const handleAddGame = () => {
        setGames(prev => 
            [...prev ?? [], { id:crypto.randomUUID(), name: "Empty", path: "", characterList: "", playerList: "" }]
        );
    }

    if (games === null) return (
        <div>
            <HomeButton />
            <p>Loading games... Or there could be an error with your games!</p>
            <p>If loading takes too long, please restart or return home.</p>
        </div>
    );
    return (
        <div>
            <HomeButton />
            {games.map(g => (
                <li key={g.id}>
                    <GameAccordion {...g} onDelete={onDelete} formId={Number(g.id)} />
                </li>
            ))}
            <hr />
            <button onClick={handleAddGame}>Create New Game</button>
        </div>
    );
}