import * as React from 'react';
import { BasisTheoryProvider, useBasisTheory } from '@basis-theory/react-elements';
import Checkout from './checkout/Checkout';

export default function App() {
  // Initialize with your API key using the hook
  const { bt } = useBasisTheory('<YOUR_API_KEY>');

  return (
    <BasisTheoryProvider bt={bt}>
      <Checkout />
    </BasisTheoryProvider>
  );
}


