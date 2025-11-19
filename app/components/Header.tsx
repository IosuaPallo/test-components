'use client';

import { useState, useRef, useEffect } from 'react';
import WalletDropdown from './WalletDropdown';
import LogoButton from './LogoButton';
import styles from './Header.module.css';

export default function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <LogoButton onRouteClick={(url, e) => {
          e.preventDefault();
          window.location.href = url;
        }} />
        
        <div className={styles.walletSection} ref={dropdownRef}>
          <button className={styles.walletButton} onClick={toggleDropdown}>
            <span className={styles.walletIcon}>👨‍💼</span>
            <span className={styles.walletText}>Hero Tag</span>
            <span className={styles.chevron} style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              ▼
            </span>
          </button>
          
          <WalletDropdown isOpen={isDropdownOpen} onClose={() => setIsDropdownOpen(false)} />
        </div>
      </div>
    </header>
  );
}
