import { GameNode } from './game_data/game';

const api = (window as any).api;

export function saveGameHandler(payload: {
    path: string;
    name: string;
    playerList: string;
    characterList: string;
}) {
    return api.saveGame(payload);
}

export function loadGamesHandler(): Promise<GameNode[]> {
    return api.getGames();
}

export function deleteGameHandler(deletePayload: {
    path: string;
    name: string;
}) {
    return api.deleteGame(deletePayload);
}
