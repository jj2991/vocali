import { act, renderHook } from '@testing-library/react-native';

import { useSingleFlight } from '@/ui';

test('toques repetidos enquanto a ação roda não disparam a ação de novo', async () => {
  let release!: () => void;
  const action = jest.fn(() => new Promise<void>((r) => (release = r)));
  const { result } = await renderHook(() => useSingleFlight(action));
  let first!: Promise<void>;
  await act(async () => {
    first = result.current.run();
    void result.current.run();
    void result.current.run();
  });
  expect(action).toHaveBeenCalledTimes(1);
  expect(result.current.busy).toBe(true);
  await act(async () => {
    release();
    await first;
  });
  expect(result.current.busy).toBe(false);
  await act(async () => {
    const p = result.current.run();
    release();
    await p;
  });
  expect(action).toHaveBeenCalledTimes(2);
});
