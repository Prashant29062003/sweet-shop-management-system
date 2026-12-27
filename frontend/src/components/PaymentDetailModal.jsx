import React from "react";
import { Card, Button, Badge } from "../components";
import Modal from "./Modal";

const PaymentDetailModal = ({ payment, onClose }) => {
  if (!payment) return null;

  const items = Array.isArray(payment.items) ? payment.items : [];
  const total = payment.amount;

  return (
    <Modal isOpen={!!payment} onClose={onClose} size="lg" title="Order Details">
      <div className="space-y-4">

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground">Order ID</p>
              <p className="font-medium text-foreground break-all">{payment._id}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Date</p>
              <p className="font-medium text-foreground">
                {new Date(payment.createdAt).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Method</p>
              <p className="font-medium text-foreground uppercase">{payment.method}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Status</p>
              <Badge variant={payment.status === "success" ? "success" : "warning"}>
                {payment.status}
              </Badge>
            </div>
          </div>

          <div className="border-border pt-4">
            <h3 className="font-semibold text-foreground mb-2">Items</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {items.map((item, idx) => {
                const sweet = item.sweet || {};
                const img =
                  (Array.isArray(sweet.images) && sweet.images.length
                    ? sweet.images[0]
                    : null) ||
                  sweet.imageUrl ||
                  "https://placehold.co/80x80?text=Sweet";
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3 bg-secondary dark:bg-slate-800 rounded-lg p-2"
                  >
                    <img
                      src={img}
                      alt={sweet.name || "Sweet"}
                      className="w-12 h-12 object-cover rounded-md"
                      onError={(e) => {
                        e.currentTarget.src = "https://placehold.co/80x80?text=Sweet";
                      }}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {sweet.name || "Unknown sweet"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        ₹{sweet.price || 0} × {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-amber-700 dark:text-amber-400">
                      ₹{(sweet.price || 0) * item.quantity}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-border pt-4 flex justify-between items-center">
            <span className="text-lg font-bold text-foreground">Total</span>
            <span className="text-lg font-bold text-amber-700 dark:text-amber-400">₹{total}</span>
          </div>

        </div>
    </Modal>
  );
};

export default PaymentDetailModal;
