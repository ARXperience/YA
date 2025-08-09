import axios, { AxiosInstance } from 'axios';

export type LatLng = { lat: number; lng: number };

export interface SDKOptions {
  baseURL: string;
  token?: string;
}

export class FoodDeliverySDK {
  private client: AxiosInstance;

  constructor(opts: SDKOptions) {
    this.client = axios.create({
      baseURL: opts.baseURL,
      headers: opts.token ? { Authorization: `Bearer ${opts.token}` } : undefined,
    });
  }

  // Auth
  async login(identifier: string, otp: string, device_fingerprint?: string) {
    const { data } = await this.client.post('/auth/login', { identifier, otp, device_fingerprint });
    return data as { access_token: string; expires_in: number };
  }

  // Customers
  async getMe() {
    const { data } = await this.client.get('/customers/me');
    return data;
  }

  // Catalog
  async listRestaurants(lat: number, lng: number, radius_km = 3, sort: 'relevance'|'eta'|'rating'|'price'='relevance') {
    const { data } = await this.client.get('/catalog/restaurants', { params: { lat, lng, radius_km, sort } });
    return data.items;
  }

  async getMenu(restaurantId: string) {
    const { data } = await this.client.get(`/catalog/restaurants/${restaurantId}/menu`);
    return data;
  }

  // Cart
  async priceCart(payload: any) {
    const { data } = await this.client.post('/cart/price', payload);
    return data;
  }

  // Orders
  async createOrder(body: any, idempotencyKey: string) {
    const { data } = await this.client.post('/orders', body, { headers: { 'Idempotency-Key': idempotencyKey } });
    return data;
  }

  async getOrderTracking(orderId: string) {
    const { data } = await this.client.get(`/orders/${orderId}/tracking`);
    return data;
  }

  // Payments
  async authorizePayment(body: any) {
    const { data } = await this.client.post('/payments/authorize', body);
    return data;
  }

  // Dispatch (internal)
  async scoreDispatchCandidates(body: any) {
    const { data } = await this.client.post('/dispatch/offer', body);
    return data;
  }
}
