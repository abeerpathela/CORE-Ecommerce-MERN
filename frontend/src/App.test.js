import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { StoreProvider } from './context/StoreContext';

test('renders the NOVA storefront', async () => {
  render(
    <MemoryRouter>
      <StoreProvider><App /></StoreProvider>
    </MemoryRouter>
  );
  expect(await screen.findByText(/Objects that make the everyday/i)).toBeInTheDocument();
});
