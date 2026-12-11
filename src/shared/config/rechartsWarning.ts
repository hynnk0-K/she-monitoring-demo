const RECHARTS_SIZE_WARNING_PREFIX = 'The width(-1) and height(-1) of chart should be greater than 0';

declare global {
  // eslint-disable-next-line no-var
  var __rechartsWarnFiltered__: boolean | undefined;
}

export function suppressRechartsSizeWarning() {
  if (globalThis.__rechartsWarnFiltered__) return;

  const originalWarn = console.warn;
  console.warn = (...args: unknown[]) => {
    const [first] = args;
    if (typeof first === 'string' && first.includes(RECHARTS_SIZE_WARNING_PREFIX)) {
      return;
    }
    originalWarn(...args);
  };

  globalThis.__rechartsWarnFiltered__ = true;
}
