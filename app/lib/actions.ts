'use server';
// DAFA ARDIANTO
// NIM 3420230004
// TEKNIK INFORMATIKA - WEB TECH

import { randomUUID } from 'node:crypto';
import { sql } from '@vercel/postgres';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { AuthError } from 'next-auth';
import { auth, signIn } from '@/auth';
import {
  InvoiceIdSchema,
  InvoiceSchema,
  type InvoiceActionState,
} from '@/app/lib/definitions';

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
        case 'CallbackRouteError':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }

    throw error;
  }
}

async function requireAuthenticatedUser() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }
}

function getInvoiceFormData(formData: FormData) {
  return {
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  };
}

export async function createInvoice(
  _previousState: InvoiceActionState,
  formData: FormData,
): Promise<InvoiceActionState> {
  await requireAuthenticatedUser();

  const validatedFields = InvoiceSchema.safeParse(
    getInvoiceFormData(formData),
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please correct the highlighted fields.',
    };
  }

  const { customerId, amount, status } = validatedFields.data;

  try {
    const result = await sql`
      INSERT INTO invoices (id, customer_id, amount, status, date)
      SELECT
        ${randomUUID()},
        customers.id,
        ${Math.round(amount * 100)},
        ${status},
        CURRENT_DATE
      FROM customers
      WHERE customers.id = ${customerId}
      RETURNING id
    `;

    if (result.rows.length === 0) {
      return {
        errors: { customerId: ['The selected customer was not found.'] },
        message: 'Please select a valid customer.',
      };
    }
  } catch (error) {
    console.error('Database Error:', error);
    return { message: 'Database error: failed to create invoice.' };
  }

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
}

export async function updateInvoice(
  id: string,
  _previousState: InvoiceActionState,
  formData: FormData,
): Promise<InvoiceActionState> {
  await requireAuthenticatedUser();

  const validatedId = InvoiceIdSchema.safeParse(id);
  if (!validatedId.success) {
    return { message: 'Invalid invoice identifier.' };
  }

  const validatedFields = InvoiceSchema.safeParse(
    getInvoiceFormData(formData),
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please correct the highlighted fields.',
    };
  }

  const { customerId, amount, status } = validatedFields.data;

  try {
    const result = await sql`
      UPDATE invoices
      SET
        customer_id = ${customerId},
        amount = ${Math.round(amount * 100)},
        status = ${status}
      WHERE id = ${validatedId.data}
      RETURNING id
    `;

    if (result.rows.length === 0) {
      return { message: 'Invoice not found.' };
    }
  } catch (error) {
    console.error('Database Error:', error);
    return { message: 'Database error: failed to update invoice.' };
  }

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
}

export async function deleteInvoice(id: string) {
  await requireAuthenticatedUser();

  const validatedId = InvoiceIdSchema.safeParse(id);
  if (!validatedId.success) {
    throw new Error('Invalid invoice identifier.');
  }

  try {
    const result = await sql`
      DELETE FROM invoices
      WHERE id = ${validatedId.data}
      RETURNING id
    `;

    if (result.rows.length === 0) {
      throw new Error('Invoice not found.');
    }
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to delete invoice.');
  }

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/invoices');
}
