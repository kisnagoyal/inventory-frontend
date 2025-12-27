"use client";

import { useEffect, useState } from "react";
import { fetchSKUs } from "../../lib/api";

export default function SKUsPage() {
    const [skus, setSkus] = useState([]);

    useEffect(() => {
        fetchSKUs().then(setSkus);
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">All SKUs</h1>

            <table className="w-full border">
                <thead>
                    <tr className="border">
                        <th className="p-2 border">SKU Code</th>
                        <th className="p-2 border">Name</th>
                        <th className="p-2 border">Category</th>
                        <th className="p-2 border">Quantity</th>
                        <th className="p-2 border">Min Threshold</th>
                    </tr>
                </thead>
                <tbody>
                    {skus.map((sku) => (
                        <tr key={sku._id} className="border">
                            <td className="p-2 border">{sku.skuCode}</td>
                            <td className="p-2 border">{sku.name}</td>
                            <td className="p-2 border">{sku.category}</td>
                            <td className="p-2 border">{sku.currentQuantity}</td>
                            <td className="p-2 border">{sku.minThreshold}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
