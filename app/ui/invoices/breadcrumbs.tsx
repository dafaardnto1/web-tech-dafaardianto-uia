// DAFA ARDIANTO
// NIM 3420230004
// TEKNIK INFORMATIKA - WEB TECH

import clsx from 'clsx';
import Link from 'next/link';
import { lusitana } from '@/app/ui/fonts';

type Breadcrumb = {
  label: string;
  href: string;
  active?: boolean;
};

export default function Breadcrumbs({
  breadcrumbs,
}: {
  breadcrumbs: Breadcrumb[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 block">
      <ol className={`${lusitana.className} flex text-xl md:text-2xl`}>
        {breadcrumbs.map((breadcrumb, index) => (
          <li
            key={breadcrumb.href}
            aria-current={breadcrumb.active ? 'page' : undefined}
            className={clsx(
              'flex items-center',
              breadcrumb.active ? 'text-gray-900' : 'text-gray-500',
            )}
          >
            <Link href={breadcrumb.href}>{breadcrumb.label}</Link>
            {index < breadcrumbs.length - 1 ? (
              <span aria-hidden="true" className="mx-3">
                /
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
