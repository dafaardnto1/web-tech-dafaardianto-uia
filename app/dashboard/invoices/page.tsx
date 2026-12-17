// DAFA ARDIANTO
// NIM 3420230004
// TEKNIK INFORMATIKA - WEB TECH

import { Suspense } from 'react';
import { lusitana } from '@/app/ui/fonts';
import Search from '@/app/ui/search';
import Pagination from '@/app/ui/invoices/pagination';
import InvoicesTable from '@/app/ui/invoices/table';
import InvoicesTableSkeleton from '@/app/ui/invoices/table-skeleton';
import { CreateInvoice } from '@/app/ui/invoices/buttons';
import { fetchInvoicesPages } from '@/app/lib/data';

type InvoicesPageProps = {
  searchParams: Promise<{
    query?: string | string[];
    page?: string | string[];
  }>;
};

export default async function Page({ searchParams }: InvoicesPageProps) {
  const params = await searchParams;
  const query = typeof params.query === 'string' ? params.query : '';
  const requestedPage = Number(params.page);
  const totalPages = await fetchInvoicesPages(query);
  const currentPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? Math.min(requestedPage, Math.max(totalPages, 1))
      : 1;

  return (
    <main className="w-full">
      <h1 className={`${lusitana.className} text-2xl`}>Invoices</h1>
      <div className="mt-4 flex w-full items-center justify-between gap-2 md:mt-8">
        <Suspense fallback={<div className="h-10 flex-1 rounded-md bg-gray-100" />}>
          <Search placeholder="Search invoices..." />
        </Suspense>
        <CreateInvoice />
      </div>
      <Suspense key={`${query}-${currentPage}`} fallback={<InvoicesTableSkeleton />}>
        <InvoicesTable query={query} currentPage={currentPage} />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
        <Suspense fallback={<div className="h-10 w-32" />}>
          <Pagination totalPages={totalPages} />
        </Suspense>
      </div>
    </main>
  );
}
