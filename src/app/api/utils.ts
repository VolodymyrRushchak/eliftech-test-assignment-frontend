export async function getRequest(url: string) {
    const response = await fetch(url);
    const data = await response.json();
    const ok = response.ok;
    if (ok) return { ok, data };
    return { ok, error: data.message };
}