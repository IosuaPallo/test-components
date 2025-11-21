'use client';

import { Grid, Button } from '@mui/material';
import ExtensionIcon from '@mui/icons-material/Extension';
import styles from './LoginButton.module.css';

interface LoginButtonProps {
  onClick?: () => void | Promise<void>;
  label?: string;
}

export default function LoginButton({ onClick, label = 'DeFi Wallet' }: LoginButtonProps) {
  return (
    <Grid
      justifyContent="center"
      alignItems="center"
      size={{ xs: 12, md: 4 }}
      className={styles.loginButtonContainer}
    >
      <Button
        className={styles.loginButton}
        onClick={onClick}
      >
        <ExtensionIcon sx={{ color: 'inherit' }} />
        {label}
      </Button>
    </Grid>
  );
}
