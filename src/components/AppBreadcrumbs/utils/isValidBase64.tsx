export default function isValidBase64(s: string) {
    if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$/.test(s)) {
        return false;
    }

    try {
        const decoded = atob(s);
        if (!/^[\x20-\x7E]*$/.test(decoded)) {
            return false;
        }
        return btoa(decoded) === s;
    } catch {
        return false;
    }
};