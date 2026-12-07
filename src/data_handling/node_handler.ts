import fs from 'fs';
import path from 'path';
import os from 'os';
import { AppFiles } from '../constants';

const userDocs = path.join(os.homedir(), 'Documents');
const main = path.join(userDocs, 'pentadrone');

const folderNames = Object.values(AppFiles);

export function appSetUp(): void {
    makeAppFolder(main);
    setDirIn(main, folderNames);
}

export function getAppMainDir(target: AppFiles): string {
    return path.join(main, target);
}

function setDirIn(head: string, names: string[]): void {
    let sub: string[] = [];
    names.forEach(n => {
        sub.push(path.join(head, n))
    });
    makeDirsFromNames(sub);
}

function makeDirsFromNames(names: string[]): void {
    names.forEach(n => {
        makeAppFolder(n);
    })
}

function makeAppFolder(path: string): void {
    if(!fs.existsSync(path)) {
        console.log(`Making directory in ${path}`)
        fs.mkdirSync(path);
    }
}