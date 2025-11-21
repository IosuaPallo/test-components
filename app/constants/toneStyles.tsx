import { ReactNode } from 'react';
import Info from '@mui/icons-material/Info';
import CheckCircle from '@mui/icons-material/CheckCircle';
import WarningRounded from '@mui/icons-material/WarningRounded';
import AlertCircle from '@mui/icons-material/Error';

export enum AlertToneEnum {
  Info = 'info',
  Success = 'success',
  Warning = 'warning',
  Error = 'error',
}

interface ToneStyle {
  color: string;
  borderColor: string;
  glow: string;
  icon: ReactNode;
}

export const toneStyles: Record<AlertToneEnum, ToneStyle> = {
  [AlertToneEnum.Info]: {
    color: 'rgba(0, 217, 255, 1)',
    borderColor: 'rgba(0, 217, 255, 0.35)',
    glow: 'rgba(0, 217, 255, 0.2)',
    icon: <Info />,
  },
  [AlertToneEnum.Success]: {
    color: 'rgba(0, 255, 136, 1)',
    borderColor: 'rgba(0, 255, 136, 0.35)',
    glow: 'rgba(0, 255, 136, 0.2)',
    icon: <CheckCircle />,
  },
  [AlertToneEnum.Warning]: {
    color: 'rgba(255, 184, 0, 1)',
    borderColor: 'rgba(255, 184, 0, 0.35)',
    glow: 'rgba(255, 184, 0, 0.18)',
    icon: <WarningRounded />,
  },
  [AlertToneEnum.Error]: {
    color: 'rgba(255, 71, 87, 1)',
    borderColor: 'rgba(255, 71, 87, 0.4)',
    glow: 'rgba(255, 71, 87, 0.2)',
    icon: <AlertCircle />,
  },
};
