'use client';
// DAFA ARDIANTO
// NIM 3420230004
// TEKNIK INFORMATIKA - WEB TECH

import {
  CheckIcon,
  ClockIcon,
  CurrencyDollarIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useActionState } from 'react';
import { Button } from '@/app/ui/button';
import type {
  CustomerField,
  InvoiceActionState,
  InvoiceForm as InvoiceFormData,
} from '@/app/lib/definitions';

type InvoiceFormAction = (
  previousState: InvoiceActionState,
  formData: FormData,
) => Promise<InvoiceActionState>;

export default function InvoiceForm({
  customers,
  invoice,
  action,
  submitLabel,
}: {
  customers: CustomerField[];
  invoice?: InvoiceFormData;
  action: InvoiceFormAction;
  submitLabel: string;
}) {
  const [state, formAction, isPending] = useActionState(action, {});
  const customerError = state.errors?.customerId?.[0];
  const amountError = state.errors?.amount?.[0];
  const statusError = state.errors?.status?.[0];

  return (
    <form action={formAction}>
      <div className="rounded-xl bg-gray-50 p-4 md:p-6">
        <div className="mb-4">
          <label
            htmlFor="customerId"
            className="mb-2 block text-sm font-medium"
          >
            Choose customer
          </label>
          <div className="relative">
            <select
              id="customerId"
              name="customerId"
              required
              defaultValue={invoice?.customer_id ?? ''}
              aria-invalid={Boolean(customerError)}
              aria-describedby={customerError ? 'customer-error' : undefined}
              className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2"
            >
              <option value="" disabled>
                Select a customer
              </option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>
            <UserCircleIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
          </div>
          {customerError ? (
            <p id="customer-error" role="alert" className="mt-1 text-sm text-red-600">
              {customerError}
            </p>
          ) : null}
        </div>

        <div className="mb-4">
          <label htmlFor="amount" className="mb-2 block text-sm font-medium">
            Choose an amount
          </label>
          <div className="relative mt-2">
            <input
              id="amount"
              name="amount"
              type="number"
              step="0.01"
              min="0.01"
              max="21474836.47"
              required
              defaultValue={invoice?.amount}
              placeholder="Enter USD amount"
              aria-invalid={Boolean(amountError)}
              aria-describedby={amountError ? 'amount-error' : undefined}
              className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
            />
            <CurrencyDollarIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
          </div>
          {amountError ? (
            <p id="amount-error" role="alert" className="mt-1 text-sm text-red-600">
              {amountError}
            </p>
          ) : null}
        </div>

        <fieldset>
          <legend className="mb-2 block text-sm font-medium">
            Set the invoice status
          </legend>
          <div
            className="rounded-md border border-gray-200 bg-white px-[14px] py-3"
            aria-describedby={statusError ? 'status-error' : undefined}
          >
            <div className="flex gap-4">
              <label className="flex cursor-pointer items-center gap-2 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">
                <input
                  id="pending"
                  name="status"
                  type="radio"
                  value="pending"
                  defaultChecked={!invoice || invoice.status === 'pending'}
                  className="h-4 w-4 cursor-pointer border-gray-300"
                />
                Pending <ClockIcon className="h-4 w-4" />
              </label>
              <label className="flex cursor-pointer items-center gap-2 rounded-full bg-green-500 px-3 py-1.5 text-xs font-medium text-white">
                <input
                  id="paid"
                  name="status"
                  type="radio"
                  value="paid"
                  defaultChecked={invoice?.status === 'paid'}
                  className="h-4 w-4 cursor-pointer border-gray-300"
                />
                Paid <CheckIcon className="h-4 w-4" />
              </label>
            </div>
          </div>
          {statusError ? (
            <p id="status-error" role="alert" className="mt-1 text-sm text-red-600">
              {statusError}
            </p>
          ) : null}
        </fieldset>
      </div>

      {state.message ? (
        <p role="alert" aria-live="polite" className="mt-4 text-sm text-red-600">
          {state.message}
        </p>
      ) : null}

      <div className="mt-6 flex justify-end gap-4">
        <Link
          href="/dashboard/invoices"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        >
          Cancel
        </Link>
        <Button type="submit" disabled={isPending} aria-disabled={isPending}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
