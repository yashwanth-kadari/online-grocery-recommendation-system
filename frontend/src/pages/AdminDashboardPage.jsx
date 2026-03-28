import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { BarChart3, Users, Package, ShoppingCart } from 'lucide-react';

export default function AdminDashboardPage() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.isAdmin) return;
    fetchStats();
  }, [user]);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/admin/stats');
      setStats(data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user?.isAdmin) {
    return <div className="text-center py-12 text-red-600">Access Denied: Admin only</div>;
  }

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  const statsData = [
    { label: 'Total Products', value: stats?.totalProducts || 0, icon: Package, color: 'bg-blue-600' },
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'bg-green-600' },
    { label: 'Total Orders', value: stats?.totalOrders || 0, icon: ShoppingCart, color: 'bg-purple-600' },
    { label: 'Total Revenue', value: `₹${(stats?.totalRevenue || 0).toFixed(2)}`, icon: BarChart3, color: 'bg-yellow-600' },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsData.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-4 rounded-full`}>
                  <Icon size={24} className="text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <a href="/admin/products" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer">
          <Package size={32} className="mb-4 text-blue-600" />
          <h3 className="text-xl font-bold mb-2">Manage Products</h3>
          <p className="text-gray-600">Add, edit, or delete products</p>
        </a>

        <a href="/admin/orders" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer">
          <ShoppingCart size={32} className="mb-4 text-green-600" />
          <h3 className="text-xl font-bold mb-2">Manage Orders</h3>
          <p className="text-gray-600">View and update order status</p>
        </a>

        <a href="/admin/users" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer">
          <Users size={32} className="mb-4 text-purple-600" />
          <h3 className="text-xl font-bold mb-2">Manage Users</h3>
          <p className="text-gray-600">View and manage user roles</p>
        </a>
      </div>
    </div>
  );
}
