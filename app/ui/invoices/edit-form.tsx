// DAFA ARDIANTO
// NIM 3420230004
// TEKNIK INFORMATIKA - WEB TECH

import { updateInvoice } from '@/app/lib/actions';
import type {
  CustomerField,
  InvoiceForm as InvoiceFormData,
} from '@/app/lib/definitions';
import InvoiceForm from '@/app/ui/invoices/invoice-form';

export default function EditForm({
  invoice,
  customers,
}: {
  invoice: InvoiceFormData;
  customers: CustomerField[];
}) {
  const updateInvoiceWithId = updateInvoice.bind(null, invoice.id);

  return (
    <InvoiceForm
      customers={customers}
      invoice={invoice}
      action={updateInvoiceWithId}
      submitLabel="Edit Invoice"
    />
  );
}
