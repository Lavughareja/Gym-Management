import type { PlanType } from "@/utils/constants";

export interface PaymentVerifiedPayload {
  plan: PlanType;
  email: string;
  paymentToken: string;
}
