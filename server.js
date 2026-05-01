const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const Database = require('better-sqlite3');

const db = new Database('app.db');
db.prepare(`CREATE TABLE IF NOT EXISTS profiles (
  id INTEGER PRIMARY KEY,
  handle TEXT UNIQUE,
  name TEXT,
  bio TEXT,
  avatar TEXT,
  theme TEXT,
  links TEXT
)`).run();

const app = express();
app.use(bodyParser.json());
app.set('view engine','ejs');
app.set('views', path.join(__dirname,'views'));
app.use('/static', express.static(path.join(__dirname,'public')));

// Get profile by handle
app.get('/u/:handle', (req, res) => {
  const handle = req.params.handle;
  const row = db.prepare('SELECT * FROM profiles WHERE handle = ?').get(handle);
  if(!row) return res.status(404).send('غير موجود');
  const profile = {
    id: row.id, handle: row.handle, name: row.name, bio: row.bio,
    avatar: row.avatar || '/static/default-avatar.jpg',
    theme: JSON.parse(row.theme || '{}'),
    links: JSON.parse(row.links || '[]')
  };
  res.render('profile', { profile });
});

// Admin: create/update profile (simple; في الإنتاج لازم مصادقة)
app.post('/api/profiles', (req, res) => {
  const p = req.body;
  const exists = db.prepare('SELECT id FROM profiles WHERE handle = ?').get(p.handle);
  if(exists){
    db.prepare('UPDATE profiles SET name=?,bio=?,avatar=?,theme=?,links=? WHERE handle=?')
      .run(p.name,p.bio,p.avatar,JSON.stringify(p.theme),JSON.stringify(p.links),p.handle);
    return res.json({ ok:true, updated:true });
  }
  db.prepare('INSERT INTO profiles(handle,name,bio,avatar,theme,links) VALUES(?,?,?,?,?,?)')
    .run(p.handle,p.name,p.bio,p.avatar,JSON.stringify(p.theme),JSON.stringify(p.links));
  res.json({ ok:true, created:true });
});

app.listen(3000, ()=> console.log('Server 3000'));
