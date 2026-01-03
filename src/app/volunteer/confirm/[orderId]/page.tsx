'use client';
import { getCropById, getOrderById } from '@/lib/data';
import { notFound, useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import ConfirmationForm from '@/components/agrikart/ConfirmationForm';
import { useEffect, useState } from 'react';
import type { Order, Crop } from '@/lib/types';

export default function ConfirmOrderPage() {
  const params = useParams();
  const orderId = params.orderId as string;
  const [order, setOrder] = useState<Order | undefined>(undefined);
  const [crop, setCrop] = useState<Crop | undefined>(undefined);

  useEffect(() => {
    const foundOrder = getOrderById(orderId);
    if (foundOrder) {
      setOrder(foundOrder);
      const foundCrop = getCropById(foundOrder.cropId);
      if(foundCrop) {
        setCrop(foundCrop);
      } else {
        notFound();
      }
    } else {
      notFound();
    }
  }, [orderId]);


  if (!order || !crop) {
    return <div className="container mx-auto max-w-2xl p-4 py-8">Loading...</div>;
  }

  return (
    <div className="container mx-auto max-w-2xl p-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Confirm Order: {order.id}</CardTitle>
          <CardDescription>
            You are confirming an order for{' '}
            <span className="font-semibold text-foreground">{order.distributorName}</span>.
            The requested crop is{' '}
            <span className="font-semibold text-foreground">{order.quantityKg} kg of {crop.name}</span>.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <ConfirmationForm />
        </CardContent>
      </Card>
    </div>
  );
}
