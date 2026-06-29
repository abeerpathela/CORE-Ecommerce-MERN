import { createContext, useCallback, useEffect, useMemo, useReducer } from 'react';

const StoreContext = createContext(null);
const STORAGE_KEY = 'nova_store';

const initialState = {
  cart: {},
  wishlist: [],
  theme: 'light',
  user: null,
  toast: null,
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...initialState, ...saved, toast: null };
  } catch {
    return initialState;
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const current = state.cart[action.product.id];
      return {
        ...state,
        cart: {
          ...state.cart,
          [action.product.id]: {
            product: action.product,
            quantity: Math.min((current?.quantity || 0) + (action.quantity || 1), 10),
          },
        },
        toast: { message: `${action.product.name} added to your bag`, type: 'success' },
      };
    }
    case 'SET_QUANTITY': {
      if (action.quantity < 1) {
        const next = { ...state.cart };
        delete next[action.id];
        return { ...state, cart: next };
      }
      return {
        ...state,
        cart: {
          ...state.cart,
          [action.id]: { ...state.cart[action.id], quantity: Math.min(action.quantity, 10) },
        },
      };
    }
    case 'REMOVE_FROM_CART': {
      const next = { ...state.cart };
      delete next[action.id];
      return { ...state, cart: next, toast: { message: 'Item removed from your bag', type: 'info' } };
    }
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.includes(action.id);
      return {
        ...state,
        wishlist: exists
          ? state.wishlist.filter((id) => id !== action.id)
          : [...state.wishlist, action.id],
        toast: { message: exists ? 'Removed from saved items' : 'Saved for later', type: 'success' },
      };
    }
    case 'SET_THEME':
      return { ...state, theme: action.theme };
    case 'SET_USER':
      return { ...state, user: action.user, toast: { message: `Welcome, ${action.user.firstname}`, type: 'success' } };
    case 'LOGOUT':
      localStorage.removeItem('nova_token');
      return { ...state, user: null, toast: { message: 'You are signed out', type: 'info' } };
    case 'TOAST':
      return { ...state, toast: action.toast };
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, loadState);

  useEffect(() => {
    const { toast, ...persistable } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    document.documentElement.dataset.theme = state.theme;
  }, [state]);

  const notify = useCallback((message, type = 'info') => {
    dispatch({ type: 'TOAST', toast: { message, type } });
  }, []);

  const value = useMemo(() => {
    const cartItems = Object.values(state.cart);
    return {
      ...state,
      cartItems,
      cartCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      cartSubtotal: cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
      addToCart: (product, quantity) => dispatch({ type: 'ADD_TO_CART', product, quantity }),
      setQuantity: (id, quantity) => dispatch({ type: 'SET_QUANTITY', id, quantity }),
      removeFromCart: (id) => dispatch({ type: 'REMOVE_FROM_CART', id }),
      toggleWishlist: (id) => dispatch({ type: 'TOGGLE_WISHLIST', id }),
      toggleTheme: () => dispatch({ type: 'SET_THEME', theme: state.theme === 'light' ? 'dark' : 'light' }),
      setUser: (user) => dispatch({ type: 'SET_USER', user }),
      logout: () => dispatch({ type: 'LOGOUT' }),
      notify,
      dismissToast: () => dispatch({ type: 'TOAST', toast: null }),
    };
  }, [state, notify]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export default StoreContext;
