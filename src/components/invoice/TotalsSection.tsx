import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { InvoiceCharges } from '@/types/invoice';

interface Props {
  subtotal: number;
  charges: InvoiceCharges;
  onChange: (charges: InvoiceCharges) => void;
}

export function TotalsSection({ subtotal, charges, onChange }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChange({ ...charges, [name]: Number(value) });
  };

  const grandTotal = subtotal - charges.discount + charges.shipping + charges.tax;

  return (
    <div className="space-y-4 border rounded-lg p-6 bg-muted/30">
      <div className="flex justify-between items-center text-sm text-black">
        <span>Subtotal</span>
        <span className="font-semibold">NPR {subtotal.toFixed(2)}</span>
      </div>
      
      <div className="grid grid-cols-2 gap-4 items-center">
        <Label htmlFor="discount">Discount (NPR)</Label>
        <Input id="discount" name="discount" type="number" value={charges.discount} onChange={handleChange} />
      </div>
      
      <div className="grid grid-cols-2 gap-4 items-center">
        <Label htmlFor="shipping">Shipping (NPR)</Label>
        <Input id="shipping" name="shipping" type="number" value={charges.shipping} onChange={handleChange} />
      </div>
      
      <div className="grid grid-cols-2 gap-4 items-center">
        <Label htmlFor="tax">Other Tax (NPR)</Label>
        <Input id="tax" name="tax" type="number" value={charges.tax} onChange={handleChange} />
      </div>
      
      <div className="border-t pt-4 flex justify-between items-center text-black">
        <span className="text-lg font-bold">Grand Total</span>
        <span className="text-xl font-bold">NPR {grandTotal.toFixed(2)}</span>
      </div>
    </div>
  );
}
