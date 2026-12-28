import { Client } from './types';

// current_balance is the credit the client can still use, so what they owe is the rest of the limit.
export const debtOf = (client?: Client | null): number =>
  Math.max(0, (Number(client?.credit_limit) || 0) - (Number(client?.current_balance) || 0));
