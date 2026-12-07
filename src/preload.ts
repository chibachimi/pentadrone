import { contextBridge, ipcRenderer } from "electron";
import { API, Channels } from "./constants";
import { GameNode } from "./game_data/game";

contextBridge.exposeInMainWorld(API.Api, {
    getGames: (): Promise<GameNode[]> => 
        ipcRenderer.invoke(Channels.ReadGames),
    saveGame: (payload: {
        path: string;
        name: string;
        playerList: string;
        characterList: string;
    }): Promise<{ ok: boolean; error?: string }> =>
        ipcRenderer.invoke(Channels.SaveGame, payload),
    deleteGame: (deletePayload: {
        path: string;
        name: string;
    }): Promise<{ ok: boolean; error?: string }> =>
        ipcRenderer.invoke(Channels.DeleteGame, deletePayload),
});