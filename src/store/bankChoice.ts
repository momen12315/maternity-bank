import { useCallback, useState } from 'react';

/** Which bank the home/study catalog shows: the main bank, «بنك عبده السس», or both. */
export type BankChoice = 'main' | 'abdo' | 'all';
const KEY = 'maternity-bank:choice';
const valid = (value: unknown): value is BankChoice => value === 'main' || value === 'abdo' || value === 'all';

function read(): BankChoice {
  try {
    const value = localStorage.getItem(KEY);
    return valid(value) ? value : 'all';
  } catch {
    return 'all';
  }
}

export function useBankChoice() {
  const [choice, setChoice] = useState<BankChoice>(read);
  const choose = useCallback((next: BankChoice) => {
    setChoice(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage unavailable: keep the choice for this visit only */
    }
  }, []);
  return [choice, choose] as const;
}
