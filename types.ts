import React from 'react';

export interface BrandData {
  productName: string;
  moleculeType: string;
  indication: string;
  targetAudience: string;
  competitors: string;
  marketStatus: string;
  uniqueSellingPoints: string;
  keyChallenges: string;
  budget?: string;
  timeHorizon?: string;
}

export interface SectionProps {
  title: string;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}