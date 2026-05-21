'use client';

import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Button } from '@/components/ui/button';
import { InvoiceData } from '@/types/invoice';
import { Download, Printer } from 'lucide-react';

interface Props {
  data: InvoiceData;
}

export function InvoicePreview({ data }: Props) {
  const invoiceRef = useRef<HTMLDivElement>(null);

  const generatePDF = async () => {
    if (!invoiceRef.current) return;

    const canvas = await html2canvas(invoiceRef.current, {
      scale: 2,
      useCORS: true,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Invoice_${data.details.invoiceNumber}.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  const subtotal = data.items.reduce((sum, item) => sum + item.total, 0);
  const grandTotal = subtotal - data.charges.discount + data.charges.shipping + data.charges.tax;

  return (
    <div className="space-y-6">
      <div className="flex justify-end gap-2 no-print">
        <Button onClick={handlePrint} variant="outline">
          <Printer className="w-4 h-4 mr-2" /> Print
        </Button>
        <Button onClick={generatePDF}>
          <Download className="w-4 h-4 mr-2 text-black" /> Download PDF
        </Button>
      </div>

      <div
        ref={invoiceRef}
        className="bg-white p-8 shadow-lg border rounded-sm mx-auto max-w-[210mm] min-h-[297mm] text-[#1e293b] flex flex-col"
        id="invoice-content"
      >
        {/* Header */}
        <div className="flex justify-between items-start border-b pb-6 mb-6">
          <div className="space-y-2">
            {data.company.logo ? (
              <img src={data.company.logo} alt="Company Logo" className="h-16 w-auto object-contain" />
            ) : (
              <div className="h-16 w-16 bg-[#f1f5f9] flex items-center justify-center rounded border border-dashed text-[#94a3b8]">Logo</div>
            )}
            <h1 className="text-2xl font-bold text-[#0f172a] uppercase">{data.company.name}</h1>
            <p className="text-sm italic text-[#64748b]">{data.company.slogan}</p>
          </div>
          <div className="text-right space-y-1">
            <h2 className="text-3xl font-extrabold text-primary mb-2">INVOICE</h2>
            <p className="text-sm font-semibold">PAN: {data.company.pan}</p>
            <p className="text-sm">{data.company.address}</p>
            <p className="text-sm">{data.company.phone}</p>
            <p className="text-sm">{data.company.email}</p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Bill To</h3>
            <p className="text-lg font-bold">{data.buyer.name}</p>
            <p className="text-sm">{data.buyer.address}</p>
            {data.buyer.pan && <p className="text-sm">PAN/VAT: {data.buyer.pan}</p>}
          </div>
          <div className="text-right space-y-1">
            <h3 className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Invoice Details</h3>
            <p className="text-sm"><span className="font-semibold">Invoice #:</span> {data.details.invoiceNumber}</p>
            <p className="text-sm"><span className="font-semibold">Date:</span> {data.details.issueDate}</p>
            {data.details.dueDate && (
              <p className="text-sm"><span className="font-semibold">Due Date:</span> {data.details.dueDate}</p>
            )}
            <p className="text-sm"><span className="font-semibold">Payment:</span> {data.details.paymentMode}</p>
          </div>
        </div>

        {/* Table */}
        <div className="flex-grow">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#f8fafc] border-y-2 border-[#e2e8f0]">
                <th className="py-3 px-4 text-left text-sm font-bold uppercase tracking-wider">S.N.</th>
                <th className="py-3 px-4 text-left text-sm font-bold uppercase tracking-wider">Type</th>
                <th className="py-3 px-4 text-left text-sm font-bold uppercase tracking-wider">Description</th>
                <th className="py-3 px-4 text-right text-sm font-bold uppercase tracking-wider">Qty</th>
                <th className="py-3 px-4 text-right text-sm font-bold uppercase tracking-wider">Rate</th>
                <th className="py-3 px-4 text-right text-sm font-bold uppercase tracking-wider">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9]">
              {data.items.map((item, index) => (
                <tr key={item.id}>
                  <td className="py-3 px-4 text-sm">{index + 1}</td>
                  <td className="py-3 px-4 text-sm">{item.type}</td>
                  <td className="py-3 px-4 text-sm font-medium">{item.description}</td>
                  <td className="py-3 px-4 text-sm text-right">{item.quantity}</td>
                  <td className="py-3 px-4 text-sm text-right">{item.rate.toFixed(2)}</td>
                  <td className="py-3 px-4 text-sm text-right font-semibold">{item.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals & Signature */}
        <div className="mt-8 pt-8 border-t flex justify-between">
          <div className="w-1/2 space-y-6">
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">Notes & Terms</h4>
              <p className="text-sm whitespace-pre-wrap">{data.notes}</p>
              <p className="text-xs text-[#64748b] mt-2 italic">{data.terms}</p>
            </div>

            <div className="pt-8">
              <div className="w-48 h-24 border-b border-[#cbd5e1] relative flex items-end justify-center">
                {data.signature && (
                  <img src={data.signature} alt="Signature" className="max-h-full max-w-full object-contain pb-1" />
                )}
                <span className="absolute -bottom-6 text-xs font-bold uppercase tracking-widest text-[#94a3b8]">Authorized Signature</span>
              </div>
            </div>
          </div>

          <div className="w-1/3 space-y-2">
            <div className="flex justify-between text-sm py-1 text-black">
              <span>Subtotal</span>
              <span className="font-semibold">NPR {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm py-1 text-black">
              <span>Discount</span>
              <span className="font-semibold text-[#dc2626]">- NPR {data.charges.discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm py-1 text-black">
              <span>Shipping</span>
              <span className="font-semibold">+ NPR {data.charges.shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm py-1 border-b pb-2 text-black">
              <span>Tax</span>
              <span className="font-semibold">+ NPR {data.charges.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2 text-black">
              <span>Grand Total</span>
              <span>NPR {grandTotal.toFixed(2)}</span>
            </div>
            <div className="mt-4 p-2 bg-[#f8fafc] rounded text-[10px] text-[#94a3b8] text-center uppercase tracking-tighter">
              Amount in words: {/* Logic for converting numbers to words could go here */}
              Computer generated invoice
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-12 text-center text-[10px] text-[#94a3b8] border-t">
          <p>Thank you for your business!</p>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          @page {
            margin: 10mm;
            size: A4 portrait;
          }
          .no-print {
            display: none !important;
          }
          body {
            background: white !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          #invoice-content {
            box-shadow: none !important;
            border: none !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            min-height: auto !important;
            page-break-after: avoid;
          }
          tr, td, th {
            page-break-inside: avoid !important;
          }
          .break-before {
            page-break-before: always;
          }
        }
      `}</style>
    </div>
  );
}
