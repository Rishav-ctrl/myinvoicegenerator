import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BuyerInfo } from '@/types/invoice';

interface Props {
  data: BuyerInfo;
  onChange: (data: BuyerInfo) => void;
}

export function BuyerInfoSection({ data, onChange }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Buyer Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="buyer-name">Buyer Name</Label>
          <Input id="buyer-name" name="name" value={data.name} onChange={handleChange} placeholder="Customer Name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="buyer-pan">Buyer PAN/VAT Number</Label>
          <Input id="buyer-pan" name="pan" value={data.pan} onChange={handleChange} placeholder="Buyer PAN (Optional)" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="buyer-address">Buyer Address</Label>
          <Input id="buyer-address" name="address" value={data.address} onChange={handleChange} placeholder="Customer Address" />
        </div>
      </CardContent>
    </Card>
  );
}
