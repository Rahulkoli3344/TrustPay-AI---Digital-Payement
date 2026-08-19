export * from './types/index';
export type UserRole = 'CUSTOMER' | 'FRAUD_ANALYST' | 'ADMIN' | 'admin' | 'fraud_analyst' | 'customer';
export type UserProfile = import('./types/index').User;
