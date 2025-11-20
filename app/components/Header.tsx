'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AppBar, Toolbar, Button } from '@mui/material';
import WalletDropdown from './WalletDropdown';
import LogoButton from './LogoButton';
import styles from './Header.module.css';

const MotionAppBar = motion.create(AppBar);

export default function Header() {
  const [openWalletDropdown, setOpenWalletDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isAuthenticated] = useState(true);

  const toggleWalletDropdown = () => {
    setOpenWalletDropdown(!openWalletDropdown);
  };

  const handleCloseWalletDropdown = () => {
    setOpenWalletDropdown(false);
  };

  const navigate = (url: string, e: any) => {
    e.preventDefault();
    window.location.href = url;
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenWalletDropdown(false);
      }
    };

    if (openWalletDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openWalletDropdown]);

  return (
    <MotionAppBar className={styles.motionAppBar}>
      <Toolbar sx={{ width: '100%', position: 'relative' }}>
        <div
          style={{
            flexGrow: 1,
          }}
        >
          <LogoButton onRouteClick={navigate} />
        </div>

        {isAuthenticated && (
          <section className={styles.walletHeaderSection} ref={dropdownRef}>
            <Button
              className={styles.walletDropdownButton}
              onClick={toggleWalletDropdown}
            >
              <span className={styles.walletIcon}>👨‍💼</span>
              <span className={styles.walletText}>My Wallet</span>
              <span
                key={'chevron'}
                className={styles.chevron}
                data-open={openWalletDropdown ? 'true' : 'false'}
              >
                ▼
              </span>
            </Button>
            <WalletDropdown
              isOpen={openWalletDropdown}
              onClose={handleCloseWalletDropdown}
            />
          </section>
        )}
      </Toolbar>
    </MotionAppBar>
  );
}
