'use client';

import { useEffect, useState } from 'react';
import InfiniteLightMovingBorder from './InfiniteLightMovingBorder';
import styles from './LogoButton.module.css';

export type LogoButtonProps = {
  onRouteClick: (url: string, e: any) => void;
};

const URLS = {
  LANDING: '/',
};

const LogoButton = (props: LogoButtonProps) => {
  const { onRouteClick } = props;
  const [isMd, setIsMd] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMd(window.innerWidth >= 900);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const badgeWidth = isMd ? '300px' : '150px';
  const badgeHeight = '54px';

  return (
    <InfiniteLightMovingBorder
      width={badgeWidth}
      height={badgeHeight}
      borderWidth="2px"
      borderRadius="12px"
      background="#1a1f35"
      lightWidth="16px"
      borderColor="rgba(35, 247, 221, 0.5)"
    >
      <button
        className={styles.logoButton}
        onClick={(event) => onRouteClick(URLS.LANDING, event)}
      >
        <div className={styles.content}>
          <div className={styles.logoContainer}>
            <img
              src="/next.svg"
              alt="Logo"
              width={isMd ? 140 : 110}
              height={28}
              className={styles.logoImage}
            />
          </div>

          {isMd && (
            <>
              <div className={styles.divider} />
              <div className={styles.poweredBySection}>
                <span className={styles.poweredByText}>powered by</span>
                <img
                  src="/globe.svg"
                  alt="Provider Logo"
                  width={isMd ? 120 : 94}
                  height={20}
                  className={styles.providerLogo}
                />
              </div>
            </>
          )}
        </div>
      </button>
    </InfiniteLightMovingBorder>
  );
};

export default LogoButton;
