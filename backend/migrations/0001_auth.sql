-- 1. Tabel pengguna
CREATE TABLE pengguna (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL COLLATE NOCASE UNIQUE,
    password_hash TEXT NOT NULL,
    password_salt TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabel sesi login
CREATE TABLE sesi (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    expires_at INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES pengguna(id)
);

-- 3. Tabel saldo masing-masing pengguna
CREATE TABLE pengaturan_pengguna (
    user_id INTEGER PRIMARY KEY,
    saldo_awal INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES pengguna(id)
);

-- 4. Menambahkan pemilik pada transaksi
ALTER TABLE transaksi
ADD COLUMN user_id INTEGER REFERENCES pengguna(id);

-- 5. Mempercepat pencarian transaksi berdasarkan pengguna
CREATE INDEX idx_transaksi_user_id
ON transaksi(user_id);

-- 6. Mempercepat pencarian sesi berdasarkan pengguna
CREATE INDEX idx_sesi_user_id
ON sesi(user_id);
-- 7. Mencatat pemilik data lama Finly
CREATE TABLE pemilik_data_lama (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    user_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES pengguna(id)
);