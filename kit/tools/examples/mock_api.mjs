// Local mock of the PayXa API for recording the REAL checkout UI with dummy data.
// No real merchant, order or payment. QR payload points to a non-payable demo VPA.
// GET /__state/<ORDER_STATUS> switches what the status endpoint reports.
import http from 'node:http';

let orderStatus = 'CHECKOUT_ACTIVE';
const now = Date.now();
const session = () => ({
  session_id: 'cs_demo_reel02',
  status: 'ACTIVE',
  order: {
    id: 'ord_demo_reel02', merchant_order_id: 'ORD_4829', amount_paise: 99900, currency: 'INR',
    description: 'Starter Website Template', status: orderStatus, customer_name: null,
    created_at: new Date(now - 60000).toISOString(), expires_at: new Date(now + 14 * 60000).toISOString(),
  },
  merchant: { business_name: 'Demo Store', contact_email: null, return_url: null, cancel_url: null },
  upi_uri: 'upi://pay?pa=demo@payxa&pn=Demo%20Store&am=999.00&cu=INR&tn=DEMO-NOT-PAYABLE',
  qr_payload: 'upi://pay?pa=demo@payxa&pn=Demo%20Store&am=999.00&cu=INR&tn=DEMO-NOT-PAYABLE',
  expires_at: new Date(now + 14 * 60000).toISOString(),
  started_at: new Date(now - 30000).toISOString(),
  payment_instructions: { upi_id: 'demo@payxa', payee_name: 'Demo Store', upi_uri: 'upi://pay?pa=demo@payxa', qr_payload: 'upi://pay?pa=demo@payxa' },
});
const send = (res, code, body) => {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': '*' });
  res.end(JSON.stringify(body));
};
http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (u.startsWith('/__state/')) { orderStatus = u.split('/').pop(); return send(res, 200, { orderStatus }); }
  if (u.endsWith('/status')) return send(res, 200, { success: true, data: { session_id: 'cs_demo_reel02', session_status: 'ACTIVE', order_status: orderStatus, is_expired: false, verified_payment: null } });
  if (u.endsWith('/start')) return send(res, 200, { success: true, data: { session_id: 'cs_demo_reel02', status: 'ACTIVE', order_status: orderStatus } });
  if (u.includes('/checkout-sessions/')) return send(res, 200, { success: true, data: session() });
  send(res, 404, { error: { code: 'NOT_FOUND', message: 'mock' } });
}).listen(4799, '127.0.0.1', () => console.log('mock api on 4799'));
