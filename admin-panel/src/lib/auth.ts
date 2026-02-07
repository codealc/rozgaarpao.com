export const isAuthenticated = (): boolean => {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('admin_token');
};

export const getToken = (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('admin_token');
};

export const setToken = (token: string): void => {
    localStorage.setItem('admin_token', token);
};

export const removeToken = (): void => {
    localStorage.removeItem('admin_token');
};

export const getUserFromToken = (): any => {
    const token = getToken();
    if (!token) return null;

    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map((c) => {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));

        return JSON.parse(jsonPayload);
    } catch (error) {
        return null;
    }
};

export const isAdmin = (): boolean => {
    const user = getUserFromToken();
    return user?.role === 'admin';
};
