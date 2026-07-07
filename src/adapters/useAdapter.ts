// ---------------------------------------------------------------------------
// Adapter Provider — singleton pattern (no provide/inject needed)
//
// Switches between MockAdapter and HttpAdapter based on VITE_USE_MOCK.
// The adapter instance is created once and imported directly wherever needed.
// ---------------------------------------------------------------------------

import type { IDataAdapter } from './DataAdapter'
import { MockAdapter } from './mockAdapter'
import { HttpAdapter } from './httpAdapter'

/** Singleton adapter instance — created once at import time */
let _adapter: IDataAdapter | null = null

/**
 * Get or create the adapter singleton.
 * Safe to call from anywhere — stores, composables, components.
 */
export function getAdapter(): IDataAdapter {
  if (!_adapter) {
    const useMock = import.meta.env.VITE_USE_MOCK !== 'false'
    _adapter = useMock ? new MockAdapter() : new HttpAdapter()
    console.log('[DataCanvas] Adapter created:', useMock ? 'Mock' : 'HTTP')
  }
  return _adapter
}
