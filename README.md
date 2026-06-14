Этот проект - маркетплейс для анонимной покупки техники. Платформа ориентирована на людей из сферы информационной безопасности, но купить что-то здесь может любой желающий!

**Стек:**
```
 1. backend - node.js
 2. frontend - Vue3
 3. database - postgressql
```

В качестве базы данных был выбран postgressql по причине того, что MongoDB не поддерживает последнее ядро линукс, на котором и стоит моя система. у меня просто не получилось запустить эту базу данных =(

**Создание базы данных с нужными таблицами(Linux Postgressql Cli):**
```
sudo -u postgres psql 

CREATE DATABASE shadowstore;
\c shadowstore

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  image VARCHAR(255),
  processor VARCHAR(100),
  ram VARCHAR(50),
  storage VARCHAR(100),
  kali_linux BOOLEAN DEFAULT FALSE,
  kali_nethunter BOOLEAN DEFAULT FALSE,
  openwrt BOOLEAN DEFAULT FALSE,
  bootloader_unlocked BOOLEAN DEFAULT FALSE,
  condition VARCHAR(100),
  owner VARCHAR(255),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id),
  product_name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  wallet_address VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

\q

```

Старт сервера:
```
cd backend
node server.js
```

Старт фронтенда:
```
cd frontend
npm run dev
```