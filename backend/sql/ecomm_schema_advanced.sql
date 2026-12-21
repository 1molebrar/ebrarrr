-- Advanced schema (PostgreSQL)
-- Includes: products, reviews, orders, order_items

CREATE TABLE IF NOT EXISTS products (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description VARCHAR(255),
  price DOUBLE PRECISION,
  image_url VARCHAR(255),
  featured BOOLEAN DEFAULT FALSE,
  details TEXT
);

CREATE TABLE IF NOT EXISTS reviews (
  id BIGSERIAL PRIMARY KEY,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_uid VARCHAR(128) NOT NULL,
  user_email VARCHAR(255),
  user_name VARCHAR(255),
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  user_uid VARCHAR(128) NOT NULL,
  user_email VARCHAR(255),
  phone VARCHAR(64),
  address TEXT,
  total_amount BIGINT NOT NULL,
  currency VARCHAR(10) NOT NULL,
  payment_intent_id VARCHAR(255) NOT NULL UNIQUE,
  status VARCHAR(40) NOT NULL, -- payment status (PAID, PENDING, ...)
  order_status VARCHAR(40) DEFAULT 'NEW_ORDER',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_profiles (
  id BIGSERIAL PRIMARY KEY,
  user_uid VARCHAR(128) NOT NULL UNIQUE,
  email VARCHAR(255),
  phone VARCHAR(64),
  address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL,
  name VARCHAR(255) NOT NULL,
  unit_price BIGINT NOT NULL,
  quantity INT NOT NULL,
  line_total BIGINT NOT NULL
);
