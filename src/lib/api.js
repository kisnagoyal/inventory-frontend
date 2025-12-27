const API_BASE_URL = "https://inventory-backend-kxvd.onrender.com/api";

export const fetchDashboardSummary = async () => {
    const res = await fetch(`${API_BASE_URL}/dashboard/summary`);
    return res.json();
};

export const fetchSKUs = async () => {
    const res = await fetch(`${API_BASE_URL}/skus`);
    return res.json();
};

export const fetchLowStock = async () => {
    const res = await fetch(`${API_BASE_URL}/alerts/low-stock`);
    return res.json();
};

export const fetchDeadStock = async () => {
    const res = await fetch(`${API_BASE_URL}/alerts/dead-stock`);
    return res.json();
};
