// Tiny JSON-file data store so the project runs with no database setup.
// Swap this file for MongoDB/Mongoose later without touching the routes' shape.
const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'data', 'db.json');

function load() {
  try {
    return JSON.parse(fs.readFileSync(FILE, 'utf8'));
  } catch {
    return { users: [], blogs: [] };
  }
}

function save(data) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

let nextId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

module.exports = { load, save, nextId };
