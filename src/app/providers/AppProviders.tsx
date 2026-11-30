import { PorscheDesignSystemProvider } from '@porsche-design-system/components-react';
import type { PropsWithChildren } from 'react';

export default function AppProviders({ children }: PropsWithChildren) {
  return <PorscheDesignSystemProvider>{children}</PorscheDesignSystemProvider>;
}
