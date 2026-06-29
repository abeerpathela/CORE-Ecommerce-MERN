import { useContext } from 'react';
import StoreContext from '../context/StoreContext';

export default function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside StoreProvider');
  return store;
}
