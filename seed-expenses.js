const https = require('https');

const API_KEY = process.argv[2];
if (!API_KEY) {
  console.error('Usage: node seed-expenses.js <API_KEY>');
  process.exit(1);
}

const expenses = [
  { date: '2025-11-27', amount: 20.00,  description: 'Claude AI subscription' },
  { date: '2025-12-27', amount: 20.00,  description: 'Claude AI subscription' },
  { date: '2026-01-27', amount: 20.00,  description: 'Claude AI subscription' },
  { date: '2026-02-27', amount: 20.00,  description: 'Claude AI subscription' },
  { date: '2026-03-27', amount: 20.00,  description: 'Claude AI subscription' },
  { date: '2026-04-27', amount: 20.00,  description: 'Claude AI subscription' },
  { date: '2026-05-27', amount: 20.00,  description: 'Claude AI subscription' },
  { date: '2026-06-26', amount: 199.12, description: 'Claude AI subscription' },
  { date: '2026-07-20', amount: 20.00,  description: 'ChatGPT Plus subscription' },
  { date: '2026-08-20', amount: 20.00,  description: 'ChatGPT Plus subscription' },
  { date: '2026-09-20', amount: 20.00,  description: 'ChatGPT Plus subscription' },
  { date: '2026-04-01', amount: 5.00,   description: 'Anthropic API credit grant (I1UH3B7B-0001)' },
  { date: '2026-09-26', amount: 20.00,  description: 'Anthropic API credit grant (I1UH3B7B-0003)' },
  { date: '2026-09-26', amount: 15.00,  description: 'Anthropic API monthly invoice (I1UH3B7B-0002)' },
];

async function post(expense) {
  const [year, month] = expense.date.split('-').map(Number);
  const body = JSON.stringify({
    category: 'professional_fees',
    amount: expense.amount,
    description: expense.description,
    expense_date: expense.date,
    year,
    month,
  });

  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'property-dashboard-server.onrender.com',
      path: '/api/expenses',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Length': Buffer.byteLength(body),
      },
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200 || res.statusCode === 201) {
          console.log(`✓ ${expense.date} $${expense.amount}`);
          resolve();
        } else {
          console.error(`✗ ${expense.date}: ${res.statusCode} ${data}`);
          resolve();
        }
      });
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

(async () => {
  for (const expense of expenses) {
    await post(expense);
  }
  console.log('Done.');
})();
