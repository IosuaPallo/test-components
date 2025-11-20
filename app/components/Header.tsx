'use client';

import { motion } from 'framer-motion';
import { AppBar, Toolbar } from '@mui/material';
import WalletHeaderSection from './WalletHeaderSection';
import LogoButton from './LogoButton';
import styles from './Header.module.css';

const MotionAppBar = motion.create(AppBar);

export default function Header() {
  const navigate = (url: string, e: any) => {
    e.preventDefault();
    window.location.href = url;
  };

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

        <WalletHeaderSection />
      </Toolbar>
    </MotionAppBar>
  );
}
