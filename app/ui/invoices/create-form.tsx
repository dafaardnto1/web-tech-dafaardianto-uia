// DAFA ARDIANTO
// NIM 3420230004
// TEKNIK INFORMATIKA - WEB TECH

import { createInvoice } from '@/app/lib/actions';
import type { CustomerField } from '@/app/lib/definitions';
import InvoiceForm from '@/app/ui/invoices/invoice-form';

export default function CreateForm({
  customers,
}: {
  customers: CustomerField[];
}) {
  return (
    <InvoiceForm
      customers={customers}
      action={createInvoice}
      submitLabel="Create Invoice"
    />
  );
}
