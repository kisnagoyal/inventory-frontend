"use client";

import { useEffect, useState } from "react";
import { fetchLowStock } from "../../lib/api";

export default function LowStockPage() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        fetchLowStock().then(setItems);
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Low Stock Items</h1>

            <ul className="list-disc pl-6">
                {items.map((sku) => (
                    <li key={sku._id}>
                        {sku.name} — Qty: {sku.currentQuantity}
                    </li>
                ))}
            </ul>
        </div>
    );
}
