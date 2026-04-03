export async function getRequest(url: string) {
    const response = await fetch(url);
    return await handleResponse(response);
}
export async function postRequest(url: string, body: any) {
    const response = await fetch(url, {
        method: "POST",
        body: JSON.stringify(body),
        headers: { 'Content-Type': 'application/json' }
    });
    return await handleResponse(response);
}

async function handleResponse(response: Response) {
    const data = await response.json();
    const ok = response.ok;
    if (ok) return { ok, data };
    return { ok, error: data.message };
}