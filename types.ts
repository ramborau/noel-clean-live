import React from 'react';

export enum Page {
  HOME = 'HOME',
  PRIVACY = 'PRIVACY',
  TERMS = 'TERMS',
  REFUND = 'REFUND',
}

export interface NavProps {
  currentPage: Page;
  navigate: (page: Page) => void;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface TestimonialItem {
  name: string;
  role: string;
  content: string;
  rating: number;
}