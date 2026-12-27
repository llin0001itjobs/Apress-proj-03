import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('./notes.db');
// Enable Write-Ahead Logging for better concurrency
db.exec(`
	PRAGMA journal_mode = WAL;
	CREATE TABLE IF NOT EXISTS notes (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	title TEXT NOT NULL,
	created_at TEXT DEFAULT CURRENT_TIMESTAMP
	) STRICT;
`);
const insert = db.prepare('INSERT INTO notes (title) VALUES (?)');
const listAll = db.prepare('SELECT id, title, created_at FROM notes ORDER BY id DESC');
insert.run('Migrated from 2013 Node.js Recipes');
insert.run('Zero external native dependencies');
console.table(listAll.all());
db.close();