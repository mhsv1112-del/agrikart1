'use client';

import { getCropById } from '@/lib/data';
import { notFound, useRouter, useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { ArrowLeft, Minus, Plus, Truck } from 'lucide-react';
import Link from 'next/link';
import type { Crop } from '@/lib/types';

export default function OrderPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [crop, setCrop] = useState<Crop | null>(null);
  const [quantity, setQuantity] = useState(100);
  
  useEffect(() => {
    const foundCrop = getCropById(id);
    if (foundCrop) {
      setCrop(foundCrop);
    } else {
      notFound();
    }
  }, [id]);


  const logisticsFee = useMemo(() => {
    // Simplified logistics calculation
    return quantity * 2.5;
  }, [quantity]);

  const cropTotal = useMemo(() => {
    if (!crop) return 0;
    return quantity * crop.pricePerKg;
  }, [quantity, crop]);

  const grandTotal = useMemo(() => {
    return cropTotal + logisticsFee;
  }, [cropTotal, logisticsFee]);

  const handlePlaceOrder = () => {
    // In a real app, this would create an order in the database
    // For this simulation, we'll navigate to a new order status page
    const newOrderId = `ORD-${Math.floor(Math.random() * 900) + 100}`;
    router.push(`/order/${newOrderId}`);
  };

  if (!crop) {
    return (
        <div className="container p-4 py-8">
            <h1 className="font-headline text-2xl font-bold">Loading crop details...</h1>
        </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 py-8">
      <Button variant="ghost" asChild className="mb-4">
        <Link href="/distributor">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Crops
        </Link>
      </Button>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-lg">
            <Image
              src={crop.image.imageUrl}
              alt={crop.name}
              fill
              className="object-cover"
              data-ai-hint={crop.image.imageHint}
            />
          </div>
          <h1 className="font-headline text-3xl font-bold">{crop.name}</h1>
          <p className="text-muted-foreground">from {crop.farmerName}</p>
          <p className="mt-2 text-2xl font-bold text-primary">
            {formatCurrency(crop.pricePerKg)}
            <span className="text-base font-normal text-muted-foreground">/kg</span>
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Place Your Order</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="quantity" className="text-sm font-medium">
                Quantity (in kg)
              </label>
              <div className="flex items-center">
                <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(100, quantity - 100))}>
                  <Minus className="h-4 w-4" />
                </Button>
                <Input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(100, parseInt(e.target.value) || 0))}
                  className="mx-2 text-center"
                  min="100"
                  step="100"
                  max={crop.availableQuantityKg}
                />
                <Button variant="outline" size="icon" onClick={() => setQuantity(Math.min(crop.availableQuantityKg, quantity + 100))}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">{crop.availableQuantityKg} kg available</p>
            </div>

            <div className="space-y-4 rounded-lg border p-4">
              <h3 className="font-semibold">Order Summary</h3>
              <div className="flex justify-between text-sm">
                <span>{crop.name} ({quantity} kg)</span>
                <span>{formatCurrency(cropTotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Truck className="h-4 w-4" /> Logistics Fee
                </span>
                <span className="text-muted-foreground">{formatCurrency(logisticsFee)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{formatCurrency(grandTotal)}</span>
              </div>
            </div>

            <Button size="lg" className="w-full" onClick={handlePlaceOrder}>
              Place Order
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
