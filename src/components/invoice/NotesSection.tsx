import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

interface Props {
  notes: string;
  terms: string;
  onNotesChange: (value: string) => void;
  onTermsChange: (value: string) => void;
}

export function NotesSection({ notes, terms, onNotesChange, onTermsChange }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notes & Terms</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="notes">Notes</Label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            className="flex min-h-[80px] w-full rounded-md border border-black bg-white text-black px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Thank you for your business!"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="terms">Terms and Conditions</Label>
          <textarea
            id="terms"
            value={terms}
            onChange={(e) => onTermsChange(e.target.value)}
            className="flex min-h-[80px] w-full rounded-md border border-black bg-white text-black px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Payment is due within 30 days."
          />
        </div>
      </CardContent>
    </Card>
  );
}
