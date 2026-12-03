import { useState, useEffect } from 'react';
import { Context } from './Context';
import useWindowWidth from './hooks/useWindowWidth';

const Provider = ({ children }) => {
    const windowWidth = useWindowWidth();

    const [tab, setTab] = useState(() => parseInt(localStorage.getItem("tab"), 10) || 0);
    const [showMedia, setShowMedia] = useState(false);
    const [mediaSrc, setMediaSrc] = useState({
        id: null,
        category: "",
        type: "",
        src: ""
    });

    const activeTab = windowWidth > 1200 && tab === 0 ? 1 : tab;

    useEffect(() => {
        document.body.style.overflow = showMedia ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [showMedia]);

    return (
        <Context.Provider value={{
            tab: activeTab, setTab,
            showMedia, setShowMedia,
            mediaSrc, setMediaSrc
        }}>
            {children}
        </Context.Provider>
    );
};

export default Provider;