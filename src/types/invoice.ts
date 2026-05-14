export type ItemType = 'Service' | 'Product';

export interface InvoiceItem {
  id: string;
  type: ItemType;
  description: string;
  quantity: number;
  rate: number;
  total: number;
}

export interface CompanyInfo {
  name: string;
  pan: string;
  address: string;
  email: string;
  phone: string;
  slogan: string;
  adminName: string;
  logo: string | null;
}

export interface BuyerInfo {
  name: string;
  pan: string;
  address: string;
}

export interface InvoiceDetails {
  invoiceNumber: string;
  issueDate: string;
  transactionDate: string;
  dueDate: string;
  paymentMode: string;
  useNepaliDate: boolean;
}

export interface InvoiceCharges {
  discount: number;
  shipping: number;
  tax: number;
}

export interface InvoiceData {
  company: CompanyInfo;
  buyer: BuyerInfo;
  details: InvoiceDetails;
  items: InvoiceItem[];
  charges: InvoiceCharges;
  signature: string | null;
  notes: string;
  terms: string;
}
