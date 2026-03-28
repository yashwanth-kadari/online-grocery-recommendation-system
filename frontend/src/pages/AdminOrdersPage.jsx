import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { CheckCircle, Clock } from 'lucide-react';

export default function AdminOrdersPage() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.isAdmin) return;
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/admin/orders');
      setOrders(data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkDelivered = async (orderId) => {
    try {
      await api.put(`/admin/orders/${orderId}`, { isDelivered: true });
      fetchOrders();
    } catch (error) {
      console.error('Failed to update order:', error);
    }
  };

  if (!user?.isAdmin) {
    return <div className="text-center py-12 text-red-600">Access Denied: Admin only</div>;
  }

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Manage Orders</h1>

      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left">Order ID</th>
              <th className="px-6 py-3 text-left">Customer</th>
              <th className="px-6 py-3 text-left">Total</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold">{order._id.slice(-8)}</td>
                <td className="px-6 py-4">{order.user?.name}</td>
                <td className="px-6 py-4 font-bold">₹{order.totalPrice.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {order.isPaid ? (
                      <>
                        <CheckCircle size={18} className="text-green-600" />
                        <span className="text-green-600">Paid</span>
                      </>
                    ) : (
                      <>
                        <Clock size={18} className="text-yellow-600" />
                        <span className="text-yellow-600">Pending</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    {order.isDelivered ? (
                      <>
                        <CheckCircle size={18} className="text-green-600" />
                        <span className="text-green-600 text-sm">Delivered</span>
                      </>
                    ) : (
                      <>
                        <Clock size={18} className="text-yellow-600" />
                        <span className="text-yellow-600 text-sm">Not Delivered</span>
                      </>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  {!order.isDelivered && (
                    <button
                      onClick={() => handleMarkDelivered(order._id)}
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                    >
                      Mark Delivered
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
