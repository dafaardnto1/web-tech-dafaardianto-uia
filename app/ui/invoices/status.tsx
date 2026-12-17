// DAFA ARDIANTO
// NIM 3420230004
// TEKNIK INFORMATIKA - WEB TECH

import { CheckIcon, ClockIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { Invoice } from '@/app/lib/definitions';

export default function InvoiceStatus({
  status,
}: {
  status: Invoice['status'];
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium',
        {
          'bg-green-100 text-green-700': status === 'paid',
          'bg-gray-100 text-gray-600': status === 'pending',
        },
      )}
    >
      {status === 'paid' ? (
        <>
          Paid
          <CheckIcon className="h-4 w-4" />
        </>
      ) : (
        <>
          Pending
          <ClockIcon className="h-4 w-4" />
        </>
      )}
    </span>
  );
}
