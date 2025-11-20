'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@mui/material';
import { useAuthenticatedContext } from '@/app/contexts/AuthContext';
import WalletDropdown from './WalletDropdown';
import styles from './WalletHeaderSection.module.css';

interface WalletHeaderSectionProps {
  // Add any props you need here
}

const WalletHeaderSection = (props: WalletHeaderSectionProps) => {
  const {} = props;

  const { isAuthenticated } = useAuthenticatedContext();

  const [openWalletDropdown, setOpenWalletDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const handleCloseWalletDropdown = () => {
    setOpenWalletDropdown(false);
  };

  const toggleWalletDropdown = () => {
    setOpenWalletDropdown(!openWalletDropdown);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !(dropdownRef.current as any).contains(event.target as Node)
      ) {
        setOpenWalletDropdown(false);
      }
    };

    if (openWalletDropdown) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [openWalletDropdown]);

  return (
    <>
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
            open={openWalletDropdown}
            onClose={handleCloseWalletDropdown}
          />
        </section>
      )}
    </>
  );
};

export default WalletHeaderSection;
