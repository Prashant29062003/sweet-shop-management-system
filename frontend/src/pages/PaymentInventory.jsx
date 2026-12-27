import React, { useEffect, useState } from "react";
import { getMyPayments } from "../api/payment.api";
import { Card, Badge, Button } from "../components/index";
import PaymentDetailModal from "../components/PaymentDetailModal";

const PaymentInventory = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedPayment, setSelectedPayment] = useState(null);

  useEffect(() => {
    getMyPayments()
      .then((res) => setPayments(res?.data || res || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-4xl mb-2">📦</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">My Purchase History</h2>

      {error && <p className="text-red-500 dark:text-red-400 text-sm">{error}</p>}

      {payments.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="text-6xl mb-4">📦</div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            No purchases yet
          </h3>
          <p className="text-muted-foreground">Your orders will appear here.</p>
        </Card>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-secondary dark:bg-slate-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Method
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="bg-card divide-y divide-border">
                {payments.map((p) => (
                  <tr key={p._id} className="hover:bg-secondary dark:hover:bg-slate-800/50">
                    <td className="px-6 py-4 text-sm text-foreground">
                      {new Date(p.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-foreground">₹{p.amount}</td>
                    <td className="px-6 py-4 text-sm uppercase text-foreground">{p.method}</td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={p.status === "success" ? "success" : "warning"}
                      >
                        {p.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button size="sm" onClick={() => setSelectedPayment(p)}>
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {selectedPayment && (
        <PaymentDetailModal
          payment={selectedPayment}
          onClose={() => setSelectedPayment(null)}
        />
      )}
    </div>
  );
};

export default PaymentInventory;
