import type { ReactNode } from 'react';
/** The catalog is bundled statically in this build, so there is nothing to wait for. */
export function CatalogBootstrap({ children }: { children: ReactNode }) {
  return children;
}
