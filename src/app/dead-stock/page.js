"use client";

import { useEffect, useState } from "react";
import { fetchDeadStock } from "../../lib/api";

export default function DeadStockPage() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        fetchDeadStock().then(setItems);
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Dead Stock Items</h1>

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
