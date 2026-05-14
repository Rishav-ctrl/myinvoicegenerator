import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select } from '@/components/ui/select';
import { Plus, Trash2 } from 'lucide-react';
import { InvoiceItem, ItemType } from '@/types/invoice';

interface Props {
  items: InvoiceItem[];
  onChange: (items: InvoiceItem[]) => void;
}

export function ItemsTable({ items, onChange }: Props) {
  const addItem = () => {
    const newItem: InvoiceItem = {
      id: crypto.randomUUID(),
      type: 'Service',
      description: '',
      quantity: 1,
      rate: 0,
      total: 0,
    };
    onChange([...items, newItem]);
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
    const newItems = items.map((item) => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if (field === 'quantity' || field === 'rate') {
          updatedItem.total = updatedItem.quantity * updatedItem.rate;
        }
        return updatedItem;
      }
      return item;
    });
    onChange(newItems);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[120px]">Type</TableHead>
              <TableHead>Particulars</TableHead>
              <TableHead className="w-[100px]">Qty</TableHead>
              <TableHead className="w-[150px]">Rate (NPR)</TableHead>
              <TableHead className="w-[150px]">Total</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <Select 
                    value={item.type} 
                    onChange={(e) => updateItem(item.id, 'type', e.target.value as ItemType)}
                  >
                    <option value="Service">Service</option>
                    <option value="Product">Product</option>
                  </Select>
                </TableCell>
                <TableCell>
                  <Input 
                    value={item.description} 
                    onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                    placeholder="Description"
                  />
                </TableCell>
                <TableCell>
                  <Input 
                    type="number" 
                    value={item.quantity} 
                    onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))}
                  />
                </TableCell>
                <TableCell>
                  <Input 
                    type="number" 
                    value={item.rate} 
                    onChange={(e) => updateItem(item.id, 'rate', Number(e.target.value))}
                  />
                </TableCell>
                <TableCell className="font-medium">
                  {item.total.toFixed(2)}
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Button onClick={addItem} variant="outline" className="w-full">
        <Plus className="w-4 h-4 mr-2" /> Add Item
      </Button>
    </div>
  );
}
