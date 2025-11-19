'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WalletIcon from '@mui/icons-material/Wallet';
import HistoryIcon from '@mui/icons-material/History';
import LogoutIcon from '@mui/icons-material/Logout';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import styles from './WalletDropdown.module.css';

interface Token {
  symbol: string;
  balance: number;
  displayBalance: string;
}

interface WalletData {
  name: string;
  address: string;
  usdBalance: number;
  tokens: Token[];
  avatar: string;
}

const mockWalletData: WalletData = {
  name: 'Main Wallet',
  address: 'erd1...gp5t',
  usdBalance: 1234.56,
  tokens: [
    {
      symbol: 'EGLD',
      balance: 50.12,
      displayBalance: '50.12 EGLD',
    },
  ],
  avatar: '👨‍💼',
};

interface WalletDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  shadowAccentColor?: string;
  gridAccentColor?: string; 
}

const hexToRgba = (hex: string, alpha: number): string => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result) {
    const r = parseInt(result[1], 16);
    const g = parseInt(result[2], 16);
    const b = parseInt(result[3], 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return hex;
};

export default function WalletDropdown({ isOpen, onClose, shadowAccentColor, gridAccentColor }: WalletDropdownProps) {
  const handleAction = (action: string) => {
    console.log(`Action: ${action}`);
    onClose();
  };

  const dropdownStyle = shadowAccentColor
    ? {
      boxShadow: `inset 0 0 0 20px ${shadowAccentColor}, 0 20px 60px rgba(35, 247, 221, 0.25)`,
        '--grid-color': gridAccentColor,
      } as React.CSSProperties
    : ({} as React.CSSProperties);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className={styles.overlay}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          />
          <motion.div
            className={styles.dropdown}
            style={{
              boxShadow: shadowAccentColor ? `inset 0 0 0 20px ${shadowAccentColor}, 0 20px 60px rgba(35, 247, 221, 0.25)` : "",
              '--grid-color': gridAccentColor ?? ""
            }}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{
              duration: 0.25,
              ease: 'easeOut',
            }}
          >
        <div className={styles.header}>
          <div className={styles.avatarContainer}>
            <div className={styles.avatar}>{mockWalletData.avatar}</div>
          </div>
          <h3 className={styles.heroTag}>Hero Tag</h3>
        </div>

        <div className={styles.walletInfo}>
          <div className={styles.walletLabel}>Main Wallet</div>
          <div className={styles.walletAddress}>
            <span className={styles.addressText}>{mockWalletData.address}</span>
            <button className={styles.copyButton} title="Copy address">
              <ContentCopyIcon sx={{ fontSize: 16 }} />
            </button>
          </div>
        </div>

        <div className={styles.balanceSection}>
          <div className={styles.usdBalance}>${mockWalletData.usdBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          
          <div className={styles.tokenBalance}>
            <span className={styles.tokenLabel}>{mockWalletData.tokens[0].symbol}</span>
            <span className={styles.tokenValue}>{mockWalletData.tokens[0].displayBalance}</span>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.actions}>
          <button className={styles.actionButton} onClick={() => handleAction('wallet')}>
            <WalletIcon className={styles.actionIcon} />
            <span className={styles.actionLabel}>Go to wallet</span>
          </button>
          <button className={styles.actionButton} onClick={() => handleAction('history')}>
            <HistoryIcon className={styles.actionIcon} />
            <span className={styles.actionLabel}>History</span>
          </button>
          <button className={styles.actionButton} onClick={() => handleAction('logout')}>
            <LogoutIcon className={styles.actionIcon} />
            <span className={styles.actionLabel}>Log out</span>
          </button>
        </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
