import { formatPrice, formatDate } from './utils';

interface Order {
  id: string;
  orderNumber: string;
  createdAt: Date;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  items: {
    name: string;
    sku: string;
    quantity: number;
    price: number;
    total: number;
  }[];
  address: {
    fullName: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    phone: string;
  };
  user: {
    name: string;
    email: string;
  };
}

export function generateInvoiceHTML(order: Order): string {
  const itemsHTML = order.items
    .map(
      (item, index) => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;">${index + 1}</td>
        <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;">
          <strong>${item.name}</strong><br/>
          <span style="color: #64748b; font-size: 12px;">SKU: ${item.sku}</span>
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: center;">${item.quantity}</td>
        <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: right;">${formatPrice(item.price)}</td>
        <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: right;">${formatPrice(item.total)}</td>
      </tr>
    `
    )
    .join('');

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Invoice - ${order.orderNumber}</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      margin: 0;
      padding: 40px;
      background: #f1f5f9;
    }
    .invoice {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 40px;
      border-bottom: 2px solid #6366f1;
      padding-bottom: 20px;
    }
    .logo {
      font-size: 28px;
      font-weight: bold;
      color: #6366f1;
    }
    .invoice-info {
      text-align: right;
    }
    .invoice-title {
      font-size: 24px;
      font-weight: bold;
      color: #1e293b;
    }
    .addresses {
      display: flex;
      justify-content: space-between;
      margin-bottom: 40px;
    }
    .address-block {
      flex: 1;
    }
    .address-block h3 {
      font-size: 14px;
      color: #64748b;
      margin-bottom: 8px;
      text-transform: uppercase;
    }
    .address-block p {
      margin: 0;
      line-height: 1.6;
      color: #1e293b;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 40px;
    }
    th {
      background: #f1f5f9;
      padding: 12px;
      text-align: left;
      font-weight: 600;
      color: #64748b;
      font-size: 12px;
      text-transform: uppercase;
    }
    .summary {
      display: flex;
      justify-content: flex-end;
    }
    .summary-table {
      width: 300px;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      border-bottom: 1px solid #e2e8f0;
    }
    .summary-row.total {
      font-weight: bold;
      font-size: 18px;
      color: #1e293b;
      border-bottom: none;
      border-top: 2px solid #6366f1;
      padding-top: 12px;
      margin-top: 8px;
    }
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e2e8f0;
      text-align: center;
      color: #64748b;
      font-size: 14px;
    }
    .status {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 9999px;
      font-size: 12px;
      font-weight: 600;
    }
    .status.paid {
      background: #dcfce7;
      color: #166534;
    }
    .status.pending {
      background: #fef3c7;
      color: #92400e;
    }
    @media print {
      body {
        padding: 0;
        background: white;
      }
      .invoice {
        box-shadow: none;
        padding: 20px;
      }
    }
  </style>
</head>
<body>
  <div class="invoice">
    <div class="header">
      <div>
        <div class="logo">ShopVerse</div>
        <p style="color: #64748b; margin: 8px 0 0;">Premium E-commerce Platform</p>
      </div>
      <div class="invoice-info">
        <div class="invoice-title">INVOICE</div>
        <p style="color: #64748b; margin: 8px 0 0;">
          <strong>Invoice #:</strong> ${order.orderNumber}<br/>
          <strong>Date:</strong> ${formatDate(order.createdAt)}<br/>
          <span class="status ${order.paymentStatus === 'COMPLETED' ? 'paid' : 'pending'}">
            ${order.paymentStatus === 'COMPLETED' ? 'PAID' : 'PENDING'}
          </span>
        </p>
      </div>
    </div>

    <div class="addresses">
      <div class="address-block">
        <h3>Bill To</h3>
        <p>
          <strong>${order.address.fullName}</strong><br/>
          ${order.address.address}<br/>
          ${order.address.city}, ${order.address.state} - ${order.address.pincode}<br/>
          ${order.address.phone}<br/>
          ${order.user.email}
        </p>
      </div>
      <div class="address-block" style="text-align: right;">
        <h3>From</h3>
        <p>
          <strong>ShopVerse Pvt. Ltd.</strong><br/>
          123 Commerce Street<br/>
          Mumbai, Maharashtra - 400001<br/>
          support@shopverse.com<br/>
          GSTIN: 27XXXXX1234X1ZX
        </p>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th style="width: 40px;">#</th>
          <th>Item</th>
          <th style="text-align: center; width: 80px;">Qty</th>
          <th style="text-align: right; width: 120px;">Price</th>
          <th style="text-align: right; width: 120px;">Total</th>
        </tr>
      </thead>
      <tbody>
        ${itemsHTML}
      </tbody>
    </table>

    <div class="summary">
      <div class="summary-table">
        <div class="summary-row">
          <span>Subtotal</span>
          <span>${formatPrice(order.subtotal)}</span>
        </div>
        ${
          order.discount > 0
            ? `
        <div class="summary-row" style="color: #16a34a;">
          <span>Discount</span>
          <span>-${formatPrice(order.discount)}</span>
        </div>
        `
            : ''
        }
        <div class="summary-row">
          <span>Shipping</span>
          <span>${order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</span>
        </div>
        <div class="summary-row">
          <span>Tax (18% GST)</span>
          <span>${formatPrice(order.tax)}</span>
        </div>
        <div class="summary-row total">
          <span>Total</span>
          <span>${formatPrice(order.total)}</span>
        </div>
      </div>
    </div>

    <div class="footer">
      <p>Thank you for shopping with ShopVerse!</p>
      <p>For any queries, contact support@shopverse.com</p>
      <p style="margin-top: 20px; font-size: 12px;">
        This is a computer-generated invoice and does not require a signature.
      </p>
    </div>
  </div>
</body>
</html>
  `;
}

export function generateInvoicePDF(order: Order): Promise<Buffer> {
  // In production, use libraries like puppeteer or html-pdf
  // For now, we return the HTML as a buffer (would need actual PDF generation)
  const html = generateInvoiceHTML(order);
  return Promise.resolve(Buffer.from(html, 'utf-8'));
}
