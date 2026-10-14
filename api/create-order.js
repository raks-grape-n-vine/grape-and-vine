import Airtable from 'airtable';

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { AIRTABLE_PAT, AIRTABLE_BASE_ID } = process.env;

  if (!AIRTABLE_PAT || !AIRTABLE_BASE_ID) {
    return res.status(500).json({ success: false, error: 'Server environment variables missing.' });
  }

  const base = new Airtable({ apiKey: AIRTABLE_PAT }).base(AIRTABLE_BASE_ID);

  // 1. GET: Fetch Orders for a Customer
  if (req.method === 'GET') {
    const { customerId } = req.query;

    if (!customerId) {
      return res.status(400).json({ success: false, error: 'Missing customerId parameter.' });
    }

    try {
      const records = await base('Orders')
        .select({
          filterByFormula: `FIND("${customerId}", {Customer}) > 0`,
        })
        .all();

      const formattedRecords = records.map((record) => ({
        id: record.id,
        ...record.fields,
      }));

      return res.status(200).json({ success: true, records: formattedRecords });
    } catch (error) {
      console.error('Fetch Orders Error:', error);
      return res.status(500).json({ success: false, error: error.message });
    }
  }

  // 2. POST: Create New Order
  if (req.method === 'POST') {
    const { customerId, orderType, wineNames, totalQuantity, totalAmount, deliveryInstructions, isUnderBond } = req.body;

    try {
      const records = await base('Orders').create([
        {
          fields: {
            'Customer': customerId ? [customerId] : [],
            'Order Date': new Date().toISOString().split('T')[0],
            'Order Type': orderType,
            'Status': 'Processing',
            'Wines ordered': Array.isArray(wineNames) ? wineNames.join(', ') : wineNames,
            'Quantity': Number(totalQuantity),
            'Total Amount Paid': Number(totalAmount),
            'Payment Status': 'Paid',
            'Delivery Instructions': deliveryInstructions || '',
            'Under Bond': Boolean(isUnderBond),
          },
        },
      ]);

      return res.status(200).json({ success: true, order: records[0] });
    } catch (error) {
      console.error('Create Order Error:', error);
      return res.status(500).json({ success: false, error: error.message });
    }
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}