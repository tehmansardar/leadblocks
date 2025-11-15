const db = require('./db');
db.prepare(`
    CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        company_name TEXT,
        email TEXT,
        status TEXT CHECK( status IN ('active' , 'inactive')) NOT NULL
    )
`).run();
console.log("Leads table created");