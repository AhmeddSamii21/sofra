import { useEffect, useState } from 'react';
const getPath = () => {
    const raw = window.location.hash.replace(/^#/, '');
    const path = raw.startsWith('/') ? raw : `/${raw}`;
    return path === '' ? '/' : path;
};
export const navigate = (path) => {
    if (getPath() === path) {
        window.scrollTo(0, 0);
        return;
    }
    window.location.hash = path;
};
export const useHashRoute = () => {
    const [path, setPath] = useState(getPath);
    useEffect(() => {
        const onHashChange = () => {
            setPath(getPath());
            window.scrollTo(0, 0);
        };
        window.addEventListener('hashchange', onHashChange);
        return () => window.removeEventListener('hashchange', onHashChange);
    }, []);
    return path;
};
