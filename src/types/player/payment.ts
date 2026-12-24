export type PaymentResult = {
  id: string;
  venue: string;
  amount: number;
  duration: number;
  paymentIntentId: string | null;
  key: string;
  status: string;
  payment: string;
  turf: { slug: string };
};
