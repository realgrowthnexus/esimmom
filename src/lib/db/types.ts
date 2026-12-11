export type Customer = {
  id: string;
  email: string;
  name: string | null;
  passwordHash: string;
  createdAt: string;
};

export type OrderStatus = "pending_payment" | "paid" | "fulfilled" | "fulfilment_failed" | "cancelled";

export type Order = {
  id: string;
  /** Secret used in the order link (/order/[id]?t=...) so guests can view their QR code. */
  accessToken: string;
  customerId: string | null;
  email: string;
  planId: string;
  planName: string;
  destination: string;
  dataMb: number;
  validityDays: number;
  provider: string;
  amountPence: number;
  currency: "GBP";
  wholesaleUsdCents: number;
  status: OrderStatus;
  paymentMethod: "stripe" | "mock";
  stripeSessionId: string | null;
  providerOrderRef: string | null;
  iccid: string | null;
  lpa: string | null;
  smdpAddress: string | null;
  activationCode: string | null;
  error: string | null;
  emailSentAt: string | null;
  createdAt: string;
  paidAt: string | null;
  fulfilledAt: string | null;
};

export interface Store {
  createCustomer(c: Omit<Customer, "id" | "createdAt">): Promise<Customer>;
  getCustomerByEmail(email: string): Promise<Customer | undefined>;
  getCustomer(id: string): Promise<Customer | undefined>;
  listCustomers(): Promise<Customer[]>;

  createOrder(o: Omit<Order, "id" | "createdAt">): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrderByStripeSession(sessionId: string): Promise<Order | undefined>;
  updateOrder(id: string, patch: Partial<Order>): Promise<Order>;
  /** Atomically move an order from one status to another; returns undefined if it was not in `from`. */
  transitionOrder(id: string, from: Order["status"][], patch: Partial<Order>): Promise<Order | undefined>;
  listOrdersForCustomer(customerId: string, email: string): Promise<Order[]>;
  listOrders(limit?: number): Promise<Order[]>;
}
