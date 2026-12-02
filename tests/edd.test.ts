import { expect, it } from 'vitest';
import { gestation, isoDay, naegele, parseDay } from '../src/engine/edd';

it("applies Naegele's rule, including the bank's example (LMP 1-3-2020 -> 8-12-2020)", () => {
  expect(isoDay(naegele(parseDay('2020-03-01')!))).toBe('2020-12-08');
  expect(isoDay(naegele(parseDay('2021-01-25')!))).toBe('2021-11-01');
  expect(isoDay(naegele(parseDay('2021-10-31')!))).toBe('2022-08-07');
});
it('computes weeks, days and trimester from the last period', () => {
  const lmp = parseDay('2024-01-01')!;
  expect(gestation(lmp, parseDay('2024-01-01')!)).toMatchObject({ weeks: 0, days: 0, trimester: 1 });
  expect(gestation(lmp, parseDay('2024-04-08')!)).toMatchObject({ weeks: 14, days: 0, trimester: 2 });
  expect(gestation(lmp, parseDay('2024-08-01')!)).toMatchObject({ weeks: 30, days: 3, trimester: 3 });
  expect(gestation(lmp, parseDay('2023-12-31')!)).toBeNull();
  expect(parseDay('2024-02-31')).toBeNull();
});
