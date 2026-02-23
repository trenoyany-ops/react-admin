import { useState, useEffect } from 'react';

export const useSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user prefers sidebar open on desktop
    const isDesktop = window.innerWidth >= 1024;
    setIsOpen(isDesktop);
  }, []);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  const openSidebar = () => {
    setIsOpen(true);
  };

  return {
    isOpen,
    toggleSidebar,
    closeSidebar,
    openSidebar,
  };
};