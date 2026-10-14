const BACKEND_URL = 'https://grape-and-vine.vercel.app/api';
const CREATE_ORDER_URL = `${BACKEND_URL}/create-order`;
const FETCH_ORDERS_URL = `${BACKEND_URL}/fetch-orders`;

export const createAirtableOrder = async (orderData) => {
  try {
    const response = await fetch(CREATE_ORDER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerId: orderData.customerId,
        orderType: orderData.orderType,
        wineNames: orderData.wineNames,
        totalQuantity: orderData.totalQuantity,
        totalAmount: orderData.totalAmount,
        deliveryInstructions: orderData.deliveryInstructions || '',
        isUnderBond: orderData.isUnderBond || false,
      }),
    });

    const responseText = await response.text();
    let data;
    try { data = JSON.parse(responseText); }
    catch {
      console.log('Server raw reply:', responseText);
      throw new Error('Server replied unexpectedly — check Vercel env vars & Airtable column names');
    }

    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Failed to record order.');
    }

    return data.order;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};

export const fetchCustomerOrders = async (customerId) => {
  try {
    const response = await fetch(`${FETCH_ORDERS_URL}?customerId=${encodeURIComponent(customerId)}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    const responseText = await response.text();
    let data;
    try { data = JSON.parse(responseText); }
    catch {
      console.log('Server raw reply:', responseText);
      // Don't throw — just return empty array so modal shows friendly message
      return [];
    }

    if (!response.ok || !data.success) {
      console.log('API not ready or no orders:', data.error);
      return [];
    }

    return data.records || [];
  } catch (error) {
    console.log('Could not load orders — returning empty list:', error.message);
    // Return empty array instead of throwing — NO MORE RED TOAST! 🎉
    return [];
  }
};