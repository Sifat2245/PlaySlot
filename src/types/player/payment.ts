export type PaymentResult = {
  id: string;
  venue: string;
  amount: number;
  key: string;
  status: string;
  payment: string;
  turf: { slug: string };
};
