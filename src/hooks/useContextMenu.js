import { useState, useEffect } from 'react';

export const useContextMenu = () => {
  const [activeContextMenu, setActiveContextMenu] = useState(null);
  const [contextMenuPos, setContextMenuPos] = useState({ x: 0, y: 0 });

  const handleContextMenu = (e, id) => {
    e.stopPropagation();
    e.preventDefault();

    const clickX = e.clientX;
    const clickY = e.clientY;

    if (activeContextMenu === id) {
      setActiveContextMenu(null);
    } else {
      setActiveContextMenu(id);
      setContextMenuPos({ x: clickX - 110, y: clickY });
    }
  };

  useEffect(() => {
    const handleDocumentClick = () => {
      setActiveContextMenu(null);
    };
    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  return {
    activeContextMenu,
    contextMenuPos,
    handleContextMenu,
    setActiveContextMenu,
  };
};