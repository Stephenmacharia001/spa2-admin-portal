import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import App from '../App';

const mockStoreInfo = [
  {
    id: '1',
    name: 'Coffee R Us',
    description: 'The go to store for coffee',
    phone_number: '555-5555',
  },
];

const mockCoffee = [
  {
    id: '1',
    name: 'Vanilla Bean',
    description: 'Medium Roast, nutty flavor',
    origin: 'Colombia',
    price: 10.0,
  },
  {
    id: '2',
    name: 'House Blend',
    description: 'Dark Roast, Rich flavor',
    origin: 'Vietnam',
    price: 12.0,
  },
];

beforeEach(() => {
  window.history.pushState({}, '', '/');

  global.fetch = vi.fn((url, options) => {
    const method = options?.method || 'GET';

    // CREATE (POST)
    if (method === 'POST') {
      const body = JSON.parse(options.body);
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ id: '3', ...body }),
      });
    }

    // UPDATE (PATCH)
    if (method === 'PATCH') {
      const body = JSON.parse(options.body);
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ ...mockCoffee[0], ...body }),
      });
    }

    // DELETE
    if (method === 'DELETE') {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
      });
    }

    // READ (GET)
    if (url.includes('/store_info')) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockStoreInfo),
      });
    }
    if (url.includes('/coffee')) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockCoffee),
      });
    }

    return Promise.reject(new Error('Unknown endpoint'));
  });
});

describe('Feature 1: Landing Page & Initial GET Fetch', () => {
  it('renders store info and active product count from backend', async () => {
    render(<App />);
    expect(await screen.findByRole('heading', { name: /Coffee R Us/i })).toBeInTheDocument();
    expect(screen.getByText(/The go to store for coffee/i)).toBeInTheDocument();
    expect(screen.getByText('555-5555')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });
});

describe('Feature 2: Client-Side Routing & Navigation', () => {
  it('navigates cleanly across Home, Products, Add Product, and Product Detail routes', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Go to Products
    await user.click(await screen.findByRole('link', { name: /^Products$/i }));
    expect(await screen.findByRole('heading', { name: /Product Catalog/i })).toBeInTheDocument();

    // Go to Product Detail
    const manageLinks = screen.getAllByRole('link', { name: /Manage \/ Edit Product/i });
    await user.click(manageLinks[0]);
    expect(await screen.findByRole('heading', { name: 'Vanilla Bean' })).toBeInTheDocument();

    // Go to Add Product
    await user.click(screen.getByRole('link', { name: /\+ Add Product/i }));
    expect(screen.getByRole('heading', { name: /Add New Coffee Product/i })).toBeInTheDocument();

    // Return Home
    await user.click(screen.getByRole('link', { name: /^Home$/i }));
    expect(await screen.findByRole('heading', { name: /Coffee R Us/i })).toBeInTheDocument();
  });
});

describe('Feature 3: Dynamic Search & Debounce Hook', () => {
  it('filters displayed products by name or origin and clears search', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(await screen.findByRole('link', { name: /^Products$/i }));
    expect(await screen.findByText('Vanilla Bean')).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/Search products/i);
    await user.type(searchInput, 'Vietnam');

    await waitFor(() => {
      expect(screen.queryByText('Vanilla Bean')).not.toBeInTheDocument();
      expect(screen.getByText('House Blend')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /Clear/i }));
    await waitFor(() => {
      expect(screen.getByText('Vanilla Bean')).toBeInTheDocument();
    });
  });
});

describe('Feature 4: Create Product (POST)', () => {
  it('submits a new coffee product and adds it to the catalog', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(await screen.findByRole('link', { name: /\+ Add Product/i }));

    await user.type(screen.getByLabelText(/Product Name/i), 'Sumatra Mandheling');
    await user.type(screen.getByLabelText(/Origin/i), 'Indonesia');
    await user.type(screen.getByLabelText(/Price/i), '14.50');
    await user.type(screen.getByLabelText(/Description/i), 'Bold earthy dark roast');

    await user.click(screen.getByRole('button', { name: /Add Product/i }));

    expect(await screen.findByText('Sumatra Mandheling')).toBeInTheDocument();
  });
});

describe('Feature 5: Update Product (PATCH)', () => {
  it('edits an existing product price and updates the view', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(await screen.findByRole('link', { name: /^Products$/i }));
    const manageLinks = await screen.findAllByRole('link', { name: /Manage \/ Edit Product/i });
    await user.click(manageLinks[0]);

    await user.click(await screen.findByRole('button', { name: /Edit Product Details/i }));

    const priceInput = screen.getByLabelText(/Price/i);
    await user.clear(priceInput);
    await user.type(priceInput, '18.99');

    await user.click(screen.getByRole('button', { name: /Save Changes/i }));

    expect(await screen.findByText(/Product updated successfully!/i)).toBeInTheDocument();
    expect(screen.getByText('$18.99')).toBeInTheDocument();
  });
});

describe('Feature 6: Delete Product (DELETE)', () => {
  it('deletes a product and removes it from the product catalog', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(await screen.findByRole('link', { name: /^Products$/i }));
    const manageLinks = await screen.findAllByRole('link', { name: /Manage \/ Edit Product/i });
    await user.click(manageLinks[0]);

    await user.click(await screen.findByRole('button', { name: /Delete Product/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Product Catalog/i })).toBeInTheDocument();
      expect(screen.queryByText('Vanilla Bean')).not.toBeInTheDocument();
    });
  });
});
