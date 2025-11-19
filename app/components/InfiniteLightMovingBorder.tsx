'use client';

import { CSSProperties } from 'react';
import styles from './InfiniteLightMovingBorder.module.css';

export interface InfiniteLightMovingBorderProps {
  children: React.ReactNode;
  borderColor?: string;
  borderWidth: string;
  width: string;
  height: string;
  borderRadius: string;
  background: string;
  lightWidth?: string;
}

const InfiniteLightMovingBorder = (props: InfiniteLightMovingBorderProps) => {
  const { children, borderColor, borderWidth, width, height, borderRadius, background, lightWidth } = props;

  return (
    <div
      className={styles.infiniteLightMoving}
      style={{
        width,
        height,
        borderRadius,
        borderColor: borderColor || 'rgba(35, 247, 221, 0.5)',
        '--ilmb-light-width': lightWidth || '5%',
        '--ilmb-animation-ease': 'cubic-bezier(0.1, 0.3, 0.67, 0.7)',
      } as CSSProperties}
    >
      <div
        className={styles.inner}
        style={{
          width: `calc(100% - ${borderWidth})`,
          height: `calc(100% - ${borderWidth})`,
          borderRadius,
          background,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default InfiniteLightMovingBorder;
