// DAFA ARDIANTO
// NIM 3420230004
// TEKNIK INFORMATIKA - WEB TECH

import { connection } from 'next/server';
import { lusitana } from '@/app/ui/fonts';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import CreateForm from '@/app/ui/invoices/create-form';
import { fetchCustomers } from '@/app/lib/data';

export default async function Page() {
  await connection();
  const customers = await fetchCustomers();

  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Invoices', href: '/dashboard/invoices' },
          {
            label: 'Create Invoice',
            href: '/dashboard/invoices/create',
            active: true,
          },
        ]}
      />
      <h1 className={`${lusitana.className} sr-only`}>Create Invoice</h1>
      <CreateForm customers={customers} />
    </main>
  );
}
