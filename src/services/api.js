import axios from 'axios';

const API = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

const EXCHANGE_RATE = 83;

// Helper to convert price values from USD to INR
const convertPrices = (data) => {
  if (!data) return data;
  if (data.products && Array.isArray(data.products)) {
    data.products = data.products.map(p => ({
      ...p,
      price: Math.round(p.price * EXCHANGE_RATE)
    }));
  } else if (data.price !== undefined) {
    data.price = Math.round(data.price * EXCHANGE_RATE);
  }
  return data;
};

/**
 * Fetch products with flexible options for searching, category selection, sorting, and pagination.
 * @param {Object} options
 * @param {number} options.limit - Max products to return
 * @param {number} options.skip - Number of products to skip (for pagination)
 * @param {string} options.q - Search keyword
 * @param {string} options.category - Category slug
 * @param {string} options.sortBy - Field to sort by (e.g., 'price', 'rating', 'title')
 * @param {string} options.order - 'asc' or 'desc'
 */
export const getProducts = async ({
  limit = 12,
  skip = 0,
  q = '',
  category = '',
  sortBy = '',
  order = '',
} = {}) => {
  let url = '/products';
  const params = { limit, skip };

  if (category) {
    url = `/products/category/${category}`;
  } else if (q) {
    url = '/products/search';
    params.q = q;
  }

  if (sortBy) {
    params.sortBy = sortBy;
    params.order = order || 'asc';
  }

  const response = await API.get(url, { params });
  return convertPrices(response.data);
};

/**
 * Fetch a single product by its ID.
 * @param {number|string} id 
 */
export const getProductById = async (id) => {
  const response = await API.get(`/products/${id}`);
  return convertPrices(response.data);
};

/**
 * Fetch all available categories.
 * DummyJSON has a /products/category-list which returns an array of strings.
 * We also handle /products/categories (which returns objects in newer versions) as a fallback.
 */
export const getCategories = async () => {
  try {
    const response = await API.get('/products/category-list');
    return response.data;
  } catch (error) {
    // Fallback if category-list is unavailable
    const response = await API.get('/products/categories');
    if (Array.isArray(response.data) && typeof response.data[0] === 'object') {
      return response.data.map(cat => cat.slug || cat.name || cat);
    }
    return response.data;
  }
};

export default {
  getProducts,
  getProductById,
  getCategories,
};
