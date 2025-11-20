'use client';

import { useState, ReactNode } from 'react';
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

interface ActionConfig {
  id: 'wallet' | 'history' | 'logout';
  label: string;
  icon: ReactNode;
  handler: () => void;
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
  open: boolean;
  onClose: () => void;
  shadowAccentColor?: string;
  gridAccentColor?: string;
}

export default function WalletDropdown({ open, onClose, shadowAccentColor, gridAccentColor }: WalletDropdownProps) {
  // Action handlers
  const handleWalletAction = () => {
    console.log('Action: wallet');
    onClose();
  };

  const handleHistoryAction = () => {
    console.log('Action: history');
    onClose();
  };

  const handleLogoutAction = () => {
    console.log('Action: logout');
    onClose();
  };

  // Action configuration
  const actions: ActionConfig[] = [
    {
      id: 'wallet',
      label: 'Go to wallet',
      icon: <WalletIcon className={styles.actionIcon} />,
      handler: handleWalletAction,
    },
    {
      id: 'history',
      label: 'History',
      icon: <HistoryIcon className={styles.actionIcon} />,
      handler: handleHistoryAction,
    },
    {
      id: 'logout',
      label: 'Log out',
      icon: <LogoutIcon className={styles.actionIcon} />,
      handler: handleLogoutAction,
    },
  ];

  return (
    <AnimatePresence>
      {open && (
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
            <div className={styles.walletCard}>
              <div className={styles.header}>
                <div className={styles.avatarContainer}>
                  <div className={styles.avatar}>{mockWalletData.avatar}</div>
                </div>
                <h3 className={styles.heroTag}>Hero Tag</h3>
              </div>

              <div className={styles.content}>
                <div className={styles.walletInfo}>
                  <div className={styles.walletLabel}>Main Wallet</div>
                  <div className={styles.walletAddress}>
                    <span className={styles.addressText}>{mockWalletData.address}</span>
                    <button className={styles.copyButton} title="Copy address">
                      <ContentCopyIcon sx={{ fontSize: 16 }} />
                    </button>
                  </div>
                </div>

                <section className={styles.balanceSection}>
                  <div className={styles.usdBalance}>${mockWalletData.usdBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>

                  <div className={styles.tokenBalance}>
                    <span className={styles.tokenLabel}>{mockWalletData.tokens[0].symbol}</span>
                    <span className={styles.tokenValue}>{mockWalletData.tokens[0].displayBalance}</span>
                  </div>
                </section>
              </div>

              <div className={styles.divider} />

              <div className={styles.actions}>
                {actions.map((action) => (
                  <button
                    key={action.id}
                    className={styles.actionButton}
                    onClick={action.handler}
                  >
                    {action.icon}
                    <span className={styles.actionLabel}>{action.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
