export function getCurrentShopId() {
    if (typeof window === "undefined") return null;
    const urlSegments = window.location.pathname.split("/");
    const idx = urlSegments.indexOf("shops");
    if (idx === -1) return null;
    return urlSegments[idx + 1] ?? null;
}