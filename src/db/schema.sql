-- قاعدة بيانات D1 الخاصة بمنصة sinusale (مرجع منظم لجميع الجداول)

CREATE TABLE IF NOT EXISTS bot_blocks (user_id INTEGER PRIMARY KEY, no_poll INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS subscriptions (user_id INTEGER PRIMARY KEY, until INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS challenges (id TEXT PRIMARY KEY, owner INTEGER, title TEXT, minutes INTEGER, nq INTEGER, join_open INTEGER DEFAULT 1, ended INTEGER DEFAULT 0, created INTEGER);
CREATE TABLE IF NOT EXISTS ch_players (ch_id TEXT, uid INTEGER, name TEXT, started INTEGER, finished INTEGER DEFAULT 0, answers TEXT DEFAULT '[]', PRIMARY KEY (ch_id, uid));
CREATE TABLE IF NOT EXISTS mg_files (chat_id INTEGER, uid INTEGER, msg_id INTEGER, file TEXT, created INTEGER, PRIMARY KEY (chat_id, uid, msg_id));
CREATE TABLE IF NOT EXISTS bot_bans (user_id INTEGER PRIMARY KEY, created INTEGER);
CREATE TABLE IF NOT EXISTS pdf_parts (chat_id INTEGER, uid INTEGER, msg_id INTEGER, text TEXT, PRIMARY KEY (chat_id, uid, msg_id));
CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v BLOB, m TEXT, exp INTEGER) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS mm_maps (uid INTEGER, part INTEGER, data TEXT, PRIMARY KEY (uid, part));

-- جدول الإضافات (Artifacts المرفوعة في D1)
CREATE TABLE IF NOT EXISTS plugins (
  id TEXT PRIMARY KEY, uid INTEGER NOT NULL, author TEXT, photo TEXT,
  name TEXT NOT NULL, descr TEXT, tag TEXT, icon TEXT, code TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', note TEXT DEFAULT '', created INTEGER, updated INTEGER
);
CREATE INDEX IF NOT EXISTS plugins_status ON plugins(status, updated);
CREATE INDEX IF NOT EXISTS plugins_uid ON plugins(uid);
CREATE TABLE IF NOT EXISTS plugin_revs (id TEXT PRIMARY KEY, name TEXT, descr TEXT, tag TEXT, icon TEXT, code TEXT, status TEXT, note TEXT, updated INTEGER);
CREATE TABLE IF NOT EXISTS plugin_profiles (uid INTEGER PRIMARY KEY, bio TEXT);

-- جدول المهارات (Skills المدمجة uid=0 + مهارات المستخدمين الخاصة)
CREATE TABLE IF NOT EXISTS skills (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  uid INTEGER NOT NULL,
  name TEXT NOT NULL,
  descr TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL,
  created INTEGER NOT NULL,
  UNIQUE(uid, name)
);
