const baseUrl = process.env.BACKEND_URL + '/shops';

export async function getShops() {
    const response = await fetch(baseUrl);
    const data = await response.json();
    const ok = response.ok;
    if (ok) return { ok, data };
    return { ok, error: data.message };
}