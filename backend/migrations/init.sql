CREATE TABLE binanceUser (
    id      SERIAL PRIMARY KEY,
    username VARCHAR(255),
    password VARCHAR(255) NOT NULL,
    depositAddress VARCHAR(255) NOT NULL,
    privateKey VARCHAR(255) NOT NULL,
    balance NUMERIC(20, 8) NOT NULL
);