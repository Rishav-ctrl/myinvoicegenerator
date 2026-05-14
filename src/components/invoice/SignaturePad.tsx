'use client';

import React, { useRef } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2, RotateCcw } from 'lucide-react';

interface SignaturePadProps {
  onSave: (signature: string | null) => void;
  initialValue?: string | null;
}

export function SignaturePad({ onSave, initialValue }: SignaturePadProps) {
  const sigCanvas = useRef<SignatureCanvas>(null);

  const clear = () => {
    sigCanvas.current?.clear();
    onSave(null);
  };

  const save = () => {
    if (sigCanvas.current?.isEmpty()) {
      onSave(null);
    } else {
      onSave(sigCanvas.current?.getTrimmedCanvas().toDataURL('image/png') || null);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">Signature</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md bg-white mb-3 overflow-hidden">
          <SignatureCanvas
            ref={sigCanvas}
            penColor="black"
            canvasProps={{
              className: "w-full h-40",
            }}
            onEnd={save}
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={clear} className="flex-1">
            <RotateCcw className="w-4 h-4 mr-2" />
            Clear
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
