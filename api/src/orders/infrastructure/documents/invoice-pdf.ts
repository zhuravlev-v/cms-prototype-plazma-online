import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import type { Order, OrderItem } from '../../domain/order.types.js';

const fontPath = fileURLToPath(
  new URL('../../../../assets/fonts/NotoSans-Regular.ttf', import.meta.url)
);
const ink = '#1e2b43';
const muted = '#64748b';
const border = '#dbe2ea';
const margin = 42;
const pageWidth = 595.28;
const pageHeight = 841.89;
const contentWidth = pageWidth - margin * 2;
const columns = {
  number: { x: 49, width: 20 },
  name: { x: 73, width: 232 },
  quantity: { x: 313, width: 57 },
  price: { x: 378, width: 76 },
  total: { x: 464, width: 89 }
};

const numberFormatter = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

function money(kopecks: number): string {
  return numberFormatter.format(kopecks / 100);
}

function drawTableHeader(doc: PDFKit.PDFDocument, y: number, currency: string) {
  doc.rect(margin, y, contentWidth, 29).fill('#e9edf3');
  doc.fillColor(ink).fontSize(9);
  doc.text('№', columns.number.x, y + 9, { width: columns.number.width });
  doc.text('Товар поставщика', columns.name.x, y + 9, {
    width: columns.name.width
  });
  doc.text('Кол-во', columns.quantity.x, y + 9, {
    width: columns.quantity.width,
    align: 'right'
  });
  doc.text(`Цена, ${currency}`, columns.price.x, y + 9, {
    width: columns.price.width,
    align: 'right'
  });
  doc.text(`Сумма, ${currency}`, columns.total.x, y + 9, {
    width: columns.total.width,
    align: 'right'
  });
  return y + 29;
}

function drawItem(
  doc: PDFKit.PDFDocument,
  item: OrderItem,
  index: number,
  y: number
) {
  const name = item.supplierName || item.clientName;
  const sourceName =
    item.supplierName && item.supplierName !== item.clientName
      ? `По заявке: ${item.clientName}`
      : null;
  doc.fontSize(9);
  const nameHeight = doc.heightOfString(name, { width: columns.name.width });
  doc.fontSize(8);
  const sourceHeight = sourceName
    ? doc.heightOfString(sourceName, { width: columns.name.width }) + 3
    : 0;
  const rowHeight = Math.max(33, nameHeight + sourceHeight + 14);

  doc.fillColor(ink).fontSize(9);
  doc.text(String(index + 1), columns.number.x, y + 8, {
    width: columns.number.width
  });
  doc.text(name, columns.name.x, y + 8, { width: columns.name.width });
  if (sourceName) {
    doc
      .fillColor(muted)
      .fontSize(8)
      .text(sourceName, columns.name.x, y + 8 + nameHeight + 3, {
        width: columns.name.width
      });
  }
  doc.fillColor(ink).fontSize(9);
  doc.text(`${item.quantity} ${item.unit}`, columns.quantity.x, y + 8, {
    width: columns.quantity.width,
    align: 'right'
  });
  doc.text(money(item.unitPriceKopecks!), columns.price.x, y + 8, {
    width: columns.price.width,
    align: 'right'
  });
  doc.text(money(item.lineTotalKopecks!), columns.total.x, y + 8, {
    width: columns.total.width,
    align: 'right'
  });
  doc
    .moveTo(margin, y + rowHeight)
    .lineTo(pageWidth - margin, y + rowHeight)
    .strokeColor(border)
    .lineWidth(0.6)
    .stroke();
  return y + rowHeight;
}

export function createInvoicePdf(order: Order): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margins: { top: margin, right: margin, bottom: 28, left: margin },
      bufferPages: true,
      info: { Title: `Счёт на оплату №${order.invoice.number}` }
    });
    const chunks: Buffer[] = [];
    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
    doc.font(fontPath);

    doc.fillColor(ink).fontSize(21).text('СЧЁТ НА ОПЛАТУ', margin, 46);
    doc
      .fontSize(10)
      .text(`№${order.invoice.number} / Заявка №${order.number}`, margin, 80);

    doc.fontSize(10).text(`Плательщик: ${order.payer.name}`, margin, 129, {
      width: contentWidth
    });
    let y = doc.y + 3;
    doc.fillColor(muted).fontSize(9);
    for (const line of [
      `ИНН ${order.payer.inn} / КПП ${order.payer.kpp}`,
      order.payer.address,
      order.payer.email
    ]) {
      doc.text(line, margin, y, { width: contentWidth });
      y = doc.y + 2;
    }

    const currency = order.currency === 'RUB' ? 'руб.' : order.currency;
    y = drawTableHeader(doc, y + 20, currency);
    for (const [index, item] of order.items.entries()) {
      const name = item.supplierName || item.clientName;
      doc.fontSize(9);
      const nameHeight = doc.heightOfString(name, {
        width: columns.name.width
      });
      doc.fontSize(8);
      const sourceHeight =
        item.supplierName && item.supplierName !== item.clientName
          ? doc.heightOfString(`По заявке: ${item.clientName}`, {
              width: columns.name.width
            }) + 3
          : 0;
      const rowHeight = Math.max(33, nameHeight + sourceHeight + 14);
      if (y + rowHeight > pageHeight - 95) {
        doc.addPage();
        doc
          .font(fontPath)
          .fillColor(ink)
          .fontSize(10)
          .text(`Счёт №${order.invoice.number} (продолжение)`, margin, 44);
        y = drawTableHeader(doc, 70, currency);
      }
      y = drawItem(doc, item, index, y);
    }

    if (y + 60 > pageHeight - 70) {
      doc.addPage();
      doc.font(fontPath);
      y = margin;
    }
    doc
      .fillColor(ink)
      .fontSize(16)
      .text(
        `Итого к оплате: ${money(order.totalKopecks)} ${currency}`,
        margin,
        y + 18,
        { width: contentWidth, align: 'right' }
      );

    const pages = doc.bufferedPageRange();
    for (let page = pages.start; page < pages.start + pages.count; page++) {
      doc.switchToPage(page);
      doc
        .fillColor(muted)
        .fontSize(8)
        .text(String(page + 1), margin, pageHeight - 44, {
          width: contentWidth,
          align: 'right'
        });
    }
    doc.end();
  });
}
