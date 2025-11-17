'use client';

export default function OrdersTable() {
  const orders = [
    {
      customerName: 'Jane Cooper',
      orderId: '#2451564',
      storeName: 'Super Indo',
      orderTime: '03:48 am',
      status: 'Pending',
      eta: '06:41 pm'
    },
    {
      customerName: 'Arlene McCoy',
      orderId: '#2451564',
      storeName: 'Grand Lucky',
      orderTime: '08:20 pm',
      status: 'Cancelled',
      eta: '06:32 pm'
    },
    {
      customerName: 'Bessie Cooper',
      orderId: '#2451564',
      storeName: 'Farmers Market',
      orderTime: '11:23 pm',
      status: 'Active',
      eta: '01:34 pm'
    }
  ];

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'status-pending';
      case 'cancelled':
        return 'status-cancelled';
      case 'active':
        return 'status-active';
      default:
        return '';
    }
  };

  return (
    <div className="orders-table">
      <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '24px' }}>
        List of Orders
      </h2>
      
      <table>
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Order ID</th>
            <th>Store Name</th>
            <th>Order Time</th>
            <th>Status</th>
            <th>ETA</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => (
            <tr key={index}>
              <td>{order.customerName}</td>
              <td>{order.orderId}</td>
              <td>{order.storeName}</td>
              <td>{order.orderTime}</td>
              <td className={getStatusClass(order.status)}>{order.status}</td>
              <td>{order.eta}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}