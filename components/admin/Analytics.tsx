'use client';

import { useState, useEffect } from 'react';
import { FaRupeeSign, FaUsers, FaNewspaper, FaChartLine } from 'react-icons/fa';

interface AnalyticsData {
  totalRevenue: number;
  totalUsers: number;
  totalArticles: number;
  dailyPlanCount: number;
  weeklyPlanCount: number;
  recentPayments: any[];
}

export default function Analytics() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch('/api/admin/analytics', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const analyticsData = await res.json();
      setData(analyticsData);
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!data) {
    return <div className="text-center py-12">No data available</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Analytics Dashboard</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-dark-card rounded-card shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Revenue</p>
              <p className="text-3xl font-bold text-primary">₹{data.totalRevenue}</p>
            </div>
            <FaRupeeSign className="text-4xl text-primary/20" />
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-card shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Users</p>
              <p className="text-3xl font-bold text-secondary">{data.totalUsers}</p>
            </div>
            <FaUsers className="text-4xl text-secondary/20" />
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-card shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Articles</p>
              <p className="text-3xl font-bold text-primary">{data.totalArticles}</p>
            </div>
            <FaNewspaper className="text-4xl text-primary/20" />
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-card shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Plan Distribution</p>
              <p className="text-sm">Daily: {data.dailyPlanCount}</p>
              <p className="text-sm">Weekly: {data.weeklyPlanCount}</p>
            </div>
            <FaChartLine className="text-4xl text-secondary/20" />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-dark-card rounded-card shadow-card p-6">
        <h3 className="text-xl font-bold mb-4">Recent Payments</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-dark-bg">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Plan</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {data.recentPayments.map((payment, idx) => (
                <tr key={idx}>
                  <td className="px-4 py-3 text-sm">{payment.createdAt}</td>
                  <td className="px-4 py-3 text-sm">₹{payment.amount / 100}</td>
                  <td className="px-4 py-3 text-sm capitalize">{payment.plan}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`px-2 py-1 rounded text-xs ${
                      payment.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
