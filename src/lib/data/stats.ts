import type { Stat } from '@/types/portfolio';

export const stats: Stat[] = [
  { id: 'experience', value: 2.6, decimals: 1, suffix: '+ Years', label: 'Experience' },
  { id: 'apps',       value: 5,   decimals: 0, suffix: '+ Apps',  label: 'Delivered' },
  { id: 'users',      value: 10,  decimals: 0, suffix: 'K+ Users', label: 'Served' },
  { id: 'uptime',     value: 99,  decimals: 0, suffix: '%',        label: 'Uptime' },
  { id: 'payments',   value: 25,  decimals: 0, suffix: 'L+ ₹',    label: 'Payments Processed' },
];
