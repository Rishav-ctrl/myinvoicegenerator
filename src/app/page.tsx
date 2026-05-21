'use client';

import React, { useState } from 'react';
import { CompanyInfoSection } from '@/components/invoice/CompanyInfoSection';
import { BuyerInfoSection } from '@/components/invoice/BuyerInfoSection';
import { InvoiceDetailsSection } from '@/components/invoice/InvoiceDetailsSection';
import { ItemsTable } from '@/components/invoice/ItemsTable';
import { TotalsSection } from '@/components/invoice/TotalsSection';
import { NotesSection } from '@/components/invoice/NotesSection';
import { SignaturePad } from '@/components/invoice/SignaturePad';
import { InvoicePreview } from '@/components/invoice/InvoicePreview';
import { InvoiceData } from '@/types/invoice';

const initialInvoiceData: InvoiceData = {
  company: {
    name: '',
    pan: '',
    address: '',
    email: '',
    phone: '',
    slogan: '',
    adminName: '',
    logo: null,
  },
  buyer: {
    name: '',
    pan: '',
    address: '',
  },
  details: {
    invoiceNumber: 'INV-001',
    issueDate: new Date().toISOString().split('T')[0],
    transactionDate: new Date().toISOString().split('T')[0],
    dueDate: new Date().toISOString().split('T')[0],
    paymentMode: 'Cash',
    useNepaliDate: false,
  },
  items: [
    { id: '1', type: 'Service', description: '', quantity: 1, rate: 0, total: 0 }
  ],
  charges: {
    discount: 0,
    shipping: 0,
    tax: 0,
  },
  signature: null,
  notes: 'Thank you for your business.',
  terms: 'Please pay within 15 days of receiving this invoice.',
};

export default function Home() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(initialInvoiceData);

  const subtotal = invoiceData.items.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <header className="mb-8 print:hidden">
          <h1 className="text-3xl font-bold text-slate-900">Nepal Invoice Pro</h1>
          <p className="text-slate-500">Create, preview, and download professional invoices</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Form Section */}
          <div className="w-full lg:w-1/2 space-y-6 print:hidden">
            <CompanyInfoSection 
              data={invoiceData.company} 
              onChange={(company) => setInvoiceData({ ...invoiceData, company })} 
            />
            <BuyerInfoSection 
              data={invoiceData.buyer} 
              onChange={(buyer) => setInvoiceData({ ...invoiceData, buyer })} 
            />
            <InvoiceDetailsSection 
              data={invoiceData.details} 
              onChange={(details) => setInvoiceData({ ...invoiceData, details })} 
            />
            <ItemsTable 
              items={invoiceData.items} 
              onChange={(items) => setInvoiceData({ ...invoiceData, items })} 
            />
            <TotalsSection 
              subtotal={subtotal}
              charges={invoiceData.charges} 
              onChange={(charges) => setInvoiceData({ ...invoiceData, charges })} 
            />
            <NotesSection 
              notes={invoiceData.notes} 
              terms={invoiceData.terms} 
              onNotesChange={(notes) => setInvoiceData({ ...invoiceData, notes })} 
              onTermsChange={(terms) => setInvoiceData({ ...invoiceData, terms })} 
            />
            <SignaturePad 
              signature={invoiceData.signature} 
              onChange={(signature) => setInvoiceData({ ...invoiceData, signature })} 
            />
          </div>

          {/* Preview Section */}
          <div className="w-full lg:w-1/2 print:w-full">
            <div className="sticky top-8 print:static">
              <h2 className="text-xl font-bold mb-4 text-slate-800 print:hidden">Live Preview</h2>
              <InvoicePreview data={invoiceData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
