import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';

const dbPath = path.resolve('./database/todo.db');

export async function connect() {
    return open({
        filename: dbPath,
        driver: sqlite3.Database
    });
}
