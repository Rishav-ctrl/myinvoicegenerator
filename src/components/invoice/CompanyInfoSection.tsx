import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CompanyInfo } from '@/types/invoice';
import { Upload } from 'lucide-react';

interface Props {
  data: CompanyInfo;
  onChange: (data: CompanyInfo) => void;
}

export function CompanyInfoSection({ data, onChange }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ ...data, logo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Company Information</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="company-name">Company Name</Label>
          <Input id="company-name" name="name" value={data.name} onChange={handleChange} placeholder="Your Company Ltd." />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company-pan">PAN Registration Number</Label>
          <Input id="company-pan" name="pan" value={data.pan} onChange={handleChange} placeholder="PAN/VAT Number" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company-address">Company Address</Label>
          <Input id="company-address" name="address" value={data.address} onChange={handleChange} placeholder="Kathmandu, Nepal" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company-email">Email</Label>
          <Input id="company-email" name="email" value={data.email} onChange={handleChange} placeholder="info@company.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company-phone">Telephone</Label>
          <Input id="company-phone" name="phone" value={data.phone} onChange={handleChange} placeholder="+977-01-XXXXXXX" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company-slogan">Company Slogan</Label>
          <Input id="company-slogan" name="slogan" value={data.slogan} onChange={handleChange} placeholder="Your business tagline" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company-admin">Prepared By / Admin Name</Label>
          <Input id="company-admin" name="adminName" value={data.adminName} onChange={handleChange} placeholder="John Doe" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company-logo">Company Logo</Label>
          <div className="flex items-center gap-4">
            {data.logo && (
              <img src={data.logo} alt="Logo Preview" className="w-12 h-12 object-contain border rounded" />
            )}
            <div className="relative flex-1">
              <Input 
                id="company-logo" 
                type="file" 
                accept="image/*" 
                onChange={handleLogoUpload}
                className="cursor-pointer"
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
