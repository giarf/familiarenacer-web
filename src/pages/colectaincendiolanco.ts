import type { APIRoute } from 'astro';

const checkoutUrl =
  'https://app.reveniu.com/checkout-custom-link/09UYJx32tcvOJKIjyhoIHK1nzeQFJVm4';

export const GET: APIRoute = ({ redirect }) => redirect(checkoutUrl, 302);
