import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select } from '@/components/ui/select';
import { InvoiceDetails } from '@/types/invoice';

interface Props {
  data: InvoiceDetails;
  onChange: (data: InvoiceDetails) => void;
}

export function InvoiceDetailsSection({ data, onChange }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      onChange({ ...data, [name]: (e.target as HTMLInputElement).checked });
    } else {
      onChange({ ...data, [name]: value });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Invoice Details</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="invoice-number">Invoice Number</Label>
          <Input id="invoice-number" name="invoiceNumber" value={data.invoiceNumber} onChange={handleChange} placeholder="0001-82/83" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="issue-date">Bill Issue Date</Label>
          <Input id="issue-date" type="date" name="issueDate" value={data.issueDate} onChange={handleChange} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="transaction-date">Transaction Date</Label>
          <Input id="transaction-date" type="date" name="transactionDate" value={data.transactionDate} onChange={handleChange} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="due-date">Due Date</Label>
          <Input id="due-date" type="date" name="dueDate" value={data.dueDate} onChange={handleChange} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="payment-mode">Payment Mode</Label>
          <Select id="payment-mode" name="paymentMode" value={data.paymentMode} onChange={handleChange}>
            <option value="Cash">Cash</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Online Payment">Online</option>
            <option value="FonePay">FonePay</option>
            <option value="eSewa">eSewa</option>
            <option value="Khalti">Khalti</option>
          </Select>
        </div>
        <div className="flex items-center space-x-2 pt-8">
          <input
            type="checkbox"
            id="nepali-date"
            name="useNepaliDate"
            checked={data.useNepaliDate}
            onChange={handleChange}
            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
          />
          <Label htmlFor="nepali-date">Include Nepali Date</Label>
        </div>
      </CardContent>
    </Card>
  );
}
