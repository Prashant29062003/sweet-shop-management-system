import React, { useEffect, useState } from "react";
import { Card, Badge } from "../components/index";
import {
  adminGetAllPayments,
  adminUpdatePaymentStatus,
} from "../api/payment.api";

const AdminPaymentPage = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = () => {
    setLoading(true);
    adminGetAllPayments()
      .then((res) => setPayments(res?.data || res || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">
        Global Payment Records
      </h2>
      <Badge variant="info" className="mb-3">{payments.length} Total Transactions</Badge>
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border">
            <thead className="bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-border text-xs font-medium uppercase">
              <tr>
                <th className="px-6 py-3 text-left text-slate-700 dark:text-slate-300">User</th>
                <th className="px-6 py-3 text-left text-slate-700 dark:text-slate-300">Amount</th>
                <th className="px-6 py-3 text-left text-slate-700 dark:text-slate-300">Date & Time</th>
              </tr>
            </thead>
            <tbody className="bg-card divide-y divide-border">
              {payments.length > 0 ? (
                payments.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 text-sm">
                      <div className="font-bold text-foreground">
                        {p.user?.username || "Unknown User"}
                      </div>
                      <div className="text-muted-foreground text-xs">
                        {p.user?.email || "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">₹{p.amount}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      <div className="font-medium">
                        {new Date(p.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(p.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td>
                    {loading
                      ? "Loading payments..."
                      : "No payments records found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default AdminPaymentPage;
