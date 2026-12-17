// DAFA ARDIANTO
// NIM 3420230004
// TEKNIK INFORMATIKA - WEB TECH

import { z } from 'zod';

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  image_url: string;
};

export type Invoice = {
  id: string;
  customer_id: string;
  amount: number;
  date: string;
  status: 'pending' | 'paid';
};

export type Revenue = {
  month: string;
  revenue: number;
};

export type LatestInvoice = {
  id: string;
  name: string;
  image_url: string;
  email: string;
  amount: string;
};

export type LatestInvoiceRaw = Omit<LatestInvoice, 'amount'> & {
  amount: number;
};

export type InvoiceTable = {
  id: string;
  name: string;
  email: string;
  image_url: string;
  amount: number;
  date: string;
  status: Invoice['status'];
};

export type CustomerField = Pick<Customer, 'id' | 'name'>;

export type InvoiceForm = Pick<
  Invoice,
  'id' | 'customer_id' | 'amount' | 'status'
>;

export const InvoiceSchema = z.object({
  customerId: z.string().min(1, 'Please select a customer.'),
  amount: z.coerce
    .number()
    .positive('Please enter an amount greater than $0.')
    .max(21_474_836.47, 'The amount is too large.'),
  status: z.enum(['pending', 'paid']),
});

export const InvoiceIdSchema = z.string().trim().min(1).max(128);

export type InvoiceActionState = {
  errors?: Partial<
    Record<'customerId' | 'amount' | 'status', string[] | undefined>
  >;
  message?: string;
};