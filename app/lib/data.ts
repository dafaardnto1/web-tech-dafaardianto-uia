// DAFA ARDIANTO
// NIM 3420230004
// TEKNIK INFORMATIKA - WEB TECH

import { sql } from '@vercel/postgres';
import {
  InvoiceTable,
  CustomerField,
  InvoiceForm,
  LatestInvoiceRaw,
  Revenue,
} from './definitions';
import { formatCurrency } from './utils';

const ITEMS_PER_PAGE = 6;

export async function fetchRevenue() {
  try {
    const data = await sql<Revenue>`SELECT * FROM revenue`;
    return data.rows;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch revenue data.');
  }
}

export async function fetchLatestInvoices() {
  try {
    const data = await sql<LatestInvoiceRaw>`
      SELECT invoices.amount, customers.name, customers.image_url, customers.email, invoices.id
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      ORDER BY invoices.date DESC
      LIMIT 5`;

    return data.rows.map((invoice) => ({
      ...invoice,
      amount: formatCurrency(invoice.amount),
    }));
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch the latest invoices.');
  }
}

export async function fetchCardData() {
  try {
    const [invoiceCount, customerCount, invoiceStatus] = await Promise.all([
      sql`SELECT COUNT(*) FROM invoices`,
      sql`SELECT COUNT(*) FROM customers`,
      sql`SELECT
            SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS "paid",
            SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) AS "pending"
          FROM invoices`,
    ]);

    const numberOfInvoices = Number(invoiceCount.rows[0].count ?? '0');
    const numberOfCustomers = Number(customerCount.rows[0].count ?? '0');
    const totalPaidInvoices = formatCurrency(invoiceStatus.rows[0].paid ?? '0');
    const totalPendingInvoices = formatCurrency(invoiceStatus.rows[0].pending ?? '0');

    return {
      numberOfCustomers,
      numberOfInvoices,
      totalPaidInvoices,
      totalPendingInvoices,
    };
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch card data.');
  }
}

export async function fetchInvoicesPages(query: string) {
  try {
    const searchTerm = `%${query.trim()}%`;
    const data = await sql`
      SELECT COUNT(*)
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      WHERE customers.name ILIKE ${searchTerm}
        OR customers.email ILIKE ${searchTerm}
        OR invoices.amount::text ILIKE ${searchTerm}
        OR invoices.status ILIKE ${searchTerm}
        OR invoices.date::text ILIKE ${searchTerm}
    `;

    return Math.ceil(Number(data.rows[0].count ?? 0) / ITEMS_PER_PAGE);
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch the total number of invoices.');
  }
}

export async function fetchFilteredInvoices(query: string, page: number) {
  try {
    const searchTerm = `%${query.trim()}%`;
    const offset = (page - 1) * ITEMS_PER_PAGE;
    const data = await sql<InvoiceTable>`
      SELECT
        invoices.id,
        customers.name,
        customers.email,
        customers.image_url,
        invoices.amount,
        invoices.date::text AS date,
        invoices.status
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      WHERE customers.name ILIKE ${searchTerm}
        OR customers.email ILIKE ${searchTerm}
        OR invoices.amount::text ILIKE ${searchTerm}
        OR invoices.status ILIKE ${searchTerm}
        OR invoices.date::text ILIKE ${searchTerm}
      ORDER BY invoices.date DESC, invoices.id
      LIMIT ${ITEMS_PER_PAGE}
      OFFSET ${offset}
    `;

    return data.rows;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch filtered invoices.');
  }
}

export async function fetchCustomers() {
  try {
    const data = await sql<CustomerField>`
      SELECT id, name
      FROM customers
      ORDER BY name ASC
    `;

    return data.rows;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch customers.');
  }
}

export async function fetchInvoiceById(id: string) {
  try {
    const data = await sql<InvoiceForm>`
      SELECT
        invoices.id,
        invoices.customer_id,
        invoices.amount::double precision / 100 AS amount,
        invoices.status
      FROM invoices
      WHERE invoices.id = ${id}
      LIMIT 1
    `;

    return data.rows[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch invoice.');
  }
}