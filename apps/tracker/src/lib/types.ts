import type { BizType, ExpenseCategory, PackageId, PaymentKind, PaymentMethod, PlanId, Stage } from "@/content/business";

/** Calendar date, "YYYY-MM-DD" (no time, no zone). Empty string = not set. */
export type DateStr = string;

export type AddOn = { id: string; name: string; price: number };

export type Client = {
  id: string;
  name: string;
  type: BizType;
  contact: string;
  phone: string;
  area: string;
  packageId: PackageId;
  price: number;
  addOns: AddOn[];
  startDate: DateStr;
  previewDate: DateStr;
  launchDate: DateStr;
  liveUrl: string;
  domain: string;
  domainRenewal: DateStr;
  hostingRenewal: DateStr;
  plan: PlanId;
  monthlyFee: number;
  status: Stage;
  notes: string;
  createdAt: string;
  updatedAt: string;
  sample?: boolean;
};

export type Payment = {
  id: string;
  date: DateStr;
  clientId: string;
  amount: number;
  kind: PaymentKind;
  method: PaymentMethod;
  note: string;
  createdAt: string;
  sample?: boolean;
};

export type Expense = {
  id: string;
  date: DateStr;
  amount: number;
  category: ExpenseCategory;
  clientId: string;
  note: string;
  createdAt: string;
  sample?: boolean;
};

export type Profile = {
  name: string;
  brand: string;
  phone: string;
  upi: string;
  signOff: string;
};

export type Data = {
  v: 1;
  clients: Client[];
  payments: Payment[];
  expenses: Expense[];
  profile: Profile;
};
