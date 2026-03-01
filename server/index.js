import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 4000;
const DB_PATH = path.join(__dirname, 'guestbook.db');
const MAX_MESSAGE_LENGTH = 1000;

// Initialize SQLite database and table
const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    name TEXT,
    message TEXT NOT NULL,
    timestamp INTEGER NOT NULL
  )
`);

const insertMessage = db.prepare(`
  INSERT INTO messages (id, name, message, timestamp)
  VALUES (@id, @name, @message, @timestamp)
`);

const selectMessages = db.prepare(`
  SELECT id, name, message, timestamp
  FROM messages
  ORDER BY timestamp DESC
`);

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.get('/api/messages', (_req, res) => {
  try {
    const messages = selectMessages.all();
    res.json({ messages });
  } catch (err) {
    console.error('Failed to load messages', err);
    res.status(500).json({ error: '无法读取留言，请稍后重试' });
  }
});

app.post('/api/messages', (req, res) => {
  const { message, name } = req.body || {};
  const trimmedMessage = typeof message === 'string' ? message.trim() : '';
  const trimmedName = typeof name === 'string' ? name.trim() : '';

  if (!trimmedMessage) {
    return res.status(400).json({ error: '留言内容不能为空' });
  }

  if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({ error: `留言内容过长（最多 ${MAX_MESSAGE_LENGTH} 字符）` });
  }

  const entry = {
    id: crypto.randomUUID(),
    name: trimmedName || '无名氏',
    message: trimmedMessage,
    timestamp: Date.now(),
  };

  try {
    insertMessage.run(entry);
    const messages = selectMessages.all();
    res.status(201).json({ message: entry, messages });
  } catch (err) {
    console.error('Failed to save message', err);
    res.status(500).json({ error: '保存留言失败，请稍后重试' });
  }
});

app.use((err, _req, res, _next) => {
  console.error('Unhandled error', err);
  res.status(500).json({ error: '服务器异常，请稍后重试' });
});

app.listen(PORT, () => {
  console.log(`Guestbook API listening on port ${PORT}`);
});
