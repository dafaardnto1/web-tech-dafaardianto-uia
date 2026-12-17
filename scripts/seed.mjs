// DAFA ARDIANTO
// NIM 3420230004
// TEKNIK INFORMATIKA - WEB TECH

import bcrypt from 'bcrypt';
import { sql } from '@vercel/postgres';

await sql`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS customers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    image_url TEXT NOT NULL
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS invoices (
    id TEXT PRIMARY KEY,
    customer_id TEXT NOT NULL REFERENCES customers(id),
    amount INTEGER NOT NULL,
    status TEXT NOT NULL,
    date DATE NOT NULL
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS revenue (
    month TEXT PRIMARY KEY,
    revenue INTEGER NOT NULL
  )
`;

const password = await bcrypt.hash('123456', 10);

await sql`
  INSERT INTO users (id, name, email, password)
  VALUES ('410544b2-4001-4271-9855-fec4b6ed3a0e', 'User', 'user@nextmail.com', ${password})
  ON CONFLICT (email) DO NOTHING
`;

const customers = [
  ['d6e15727-9fe1-4961-8c5b-4333e5a0a0b9', 'Evil Rabbit', 'evil@rabbit.com', '/logo/uialogo.png'],
  ['3958dc9e-712f-4377-85e9-9d7a7d19f2a3', 'Delba de Oliveira', 'delba@oliveira.com', '/logo/uialogo.png'],
  ['3958dc9e-742f-4377-85e9-9d7a7d19f2a2', 'Lee Robinson', 'lee@robinson.com', '/logo/uialogo.png'],
  ['3958dc9e-737a-4377-85e9-9d7a7d19f2a1', 'Steven Tey', 'steven@tey.com', '/logo/uialogo.png'],
];

for (const [id, name, email, imageUrl] of customers) {
  await sql`
    INSERT INTO customers (id, name, email, image_url)
    VALUES (${id}, ${name}, ${email}, ${imageUrl})
    ON CONFLICT (id) DO UPDATE
    SET name = EXCLUDED.name, email = EXCLUDED.email, image_url = EXCLUDED.image_url
  `;
}

await sql`
  INSERT INTO invoices (id, customer_id, amount, status, date) VALUES
    ('1', ${customers[0][0]}, 15795, 'pending', '2023-12-28'),
    ('2', ${customers[1][0]}, 20348, 'pending', '2023-12-28'),
    ('3', ${customers[2][0]}, 3040, 'paid', '2023-12-28'),
    ('4', ${customers[3][0]}, 44800, 'paid', '2023-12-28'),
    ('5', ${customers[0][0]}, 34577, 'pending', '2023-12-28')
  ON CONFLICT (id) DO NOTHING
`;

await sql`
  INSERT INTO invoices (id, customer_id, amount, status, date) VALUES
    ('6', ${customers[1][0]}, 500, 'paid', '2023-08-19'),
    ('7', ${customers[2][0]}, 54246, 'pending', '2023-07-16'),
    ('8', ${customers[3][0]}, 666, 'pending', '2023-06-27'),
    ('9', ${customers[0][0]}, 1250, 'paid', '2023-06-17'),
    ('10', ${customers[1][0]}, 3040, 'paid', '2023-05-10'),
    ('11', ${customers[2][0]}, 15795, 'pending', '2023-04-04'),
    ('12', ${customers[3][0]}, 44800, 'paid', '2023-03-19')
  ON CONFLICT (id) DO NOTHING
`;

const revenue = [
  ['Jan', 2000], ['Feb', 1800], ['Mar', 2200], ['Apr', 2500],
  ['May', 2400], ['Jun', 3200], ['Jul', 3500], ['Aug', 3700],
  ['Sep', 2500], ['Oct', 2800], ['Nov', 3000], ['Dec', 4800],
];

for (const [month, amount] of revenue) {
  await sql`
    INSERT INTO revenue (month, revenue)
    VALUES (${month}, ${amount})
    ON CONFLICT (month) DO UPDATE SET revenue = EXCLUDED.revenue
  `;
}

console.log('Database seeded successfully.');
