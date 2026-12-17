import fs from 'node:fs';
import path from 'node:path';
import { createInitialDatabase } from './seed.js';
export class LocalJsonDatabase {
    filePath;
    cache = null;
    constructor(filePath) {
        this.filePath = filePath;
        this.ensureInitialized();
    }
    ensureInitialized() {
        const dir = path.dirname(this.filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        if (!fs.existsSync(this.filePath)) {
            const seed = createInitialDatabase();
            fs.writeFileSync(this.filePath, JSON.stringify(seed, null, 2), 'utf-8');
            this.cache = seed;
        }
    }
    read() {
        if (!this.cache) {
            const raw = fs.readFileSync(this.filePath, 'utf-8');
            this.cache = JSON.parse(raw);
        }
        return this.cache;
    }
    write(data) {
        this.cache = data;
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
    }
    update(mutator) {
        const db = this.read();
        mutator(db);
        this.write(db);
        return db;
    }
}
const dbPath = path.resolve(process.cwd(), 'data', 'simp-db.json');
export const database = new LocalJsonDatabase(dbPath);
