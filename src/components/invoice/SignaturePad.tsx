'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Trash2 } from 'lucide-react';

interface SignaturePadProps {
  signature: string | null;
  onChange: (signature: string | null) => void;
}

export function SignaturePad({ signature, onChange }: SignaturePadProps) {
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clear = () => {
    onChange(null);
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-black">Signature</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {signature ? (
            <div className="relative border rounded-md p-2 bg-white flex justify-center items-center">
              <img src={signature} alt="Signature Preview" className="max-h-40 object-contain" />
              <Button 
                variant="destructive" 
                size="icon" 
                className="absolute top-2 right-2" 
                onClick={clear}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleUpload}
                  className="cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
