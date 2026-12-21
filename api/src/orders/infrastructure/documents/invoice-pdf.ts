import type { Order } from '../../domain/order.types.js';

function escapePdfText(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll('(', '\\(')
    .replaceAll(')', '\\)');
}

export function createInvoicePdf(order: Order): Buffer {
  const total = (order.totalKopecks / 100).toFixed(2);
  const content = [
    'BT',
    '/F1 18 Tf',
    '50 760 Td',
    `(${escapePdfText('Training invoice')}) Tj`,
    '/F1 12 Tf',
    '0 -28 Td',
    `(${escapePdfText(`Invoice ${order.invoice.number}`)}) Tj`,
    '0 -20 Td',
    `(${escapePdfText(`Order ${order.number}`)}) Tj`,
    '0 -20 Td',
    `(${escapePdfText(`Total ${total} ${order.currency}`)}) Tj`,
    'ET'
  ].join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
  ];

  let document = '%PDF-1.4\n';
  const offsets = [0];

  for (const object of objects) {
    offsets.push(Buffer.byteLength(document, 'latin1'));
    document += object;
  }

  const xrefOffset = Buffer.byteLength(document, 'latin1');
  document += `xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
  document += offsets
    .slice(1)
    .map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`)
    .join('');
  document += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(document, 'latin1');
}
