"use client";

import { useEffect, useState } from "react";
import { fetchDashboardSummary } from "../lib/api";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchDashboardSummary().then(setData);
  }, []);

  if (!data) return <p className="p-6">Loading dashboard...</p>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Inventory Dashboard</h1>

      <div className="grid grid-cols-2 gap-4">
        <div className="border p-4">Total SKUs: {data.totalSKUs}</div>
        <div className="border p-4">
          Total Inventory: {data.totalInventoryQuantity}
        </div>
        <div className="border p-4">
          Low Stock Items: {data.lowStockCount}
        </div>
        <div className="border p-4">
          Dead Stock Items: {data.deadStockCount}
        </div>
      </div>
    </div>
  );
}
