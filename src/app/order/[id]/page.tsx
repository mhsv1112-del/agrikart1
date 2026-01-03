'use client';
import { getCropById, getOrderById } from '@/lib/data';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import OrderStatusTracker from '@/components/agrikart/OrderStatusTracker';
import { Banknote, ShieldCheck } from 'lucide-react';
import type { Order } from '@/lib/types';
import { useEffect, useState } from 'react';

export default function OrderStatusPage() {
  const params = useParams();
  const id = params.id as string;
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const fetchedOrder = getOrderById(id) ?? {
      id: id,
      cropId: '1',
      distributorName: 'Swiggy Instamart',
      quantityKg: 50,
      totalPrice: 1650,
      logisticsFee: 150,
      status: 'Placed',
      pincode: '500081',
      date: new Date().toISOString().split('T')[0],
    };
    if (fetchedOrder) {
      setOrder(fetchedOrder);
    } else {
      notFound();
    }
  }, [id]);

  if (!order) {
    return (
        <div className="container p-4 py-8">
            <h1 className="font-headline text-2xl font-bold">Loading order details...</h1>
        </div>
    );
  }

  const crop = getCropById(order.cropId);

  if (!crop) {
    // This can happen briefly while order is loading, handle gracefully
    return (
        <div className="container p-4 py-8">
            <h1 className="font-headline text-2xl font-bold">Loading crop details...</h1>
        </div>
    );
  }

  const isPaymentHeld = ['Confirmed', 'Pickup'].includes(order.status);
  const isPaymentReleased = order.status === 'Delivered';

  return (
    <div className="container mx-auto max-w-4xl p-4 py-8">
      <div className="mb-6">
        <h1 className="font-headline text-3xl font-bold">Order Details</h1>
        <p className="text-muted-foreground">
          Order ID: {order.id} | Placed on: {new Date(order.date).toLocaleDateString()}
        </p>
      </div>
      
      <div className="mb-8">
        <OrderStatusTracker currentStatus={order.status} />
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className='font-headline'>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start space-x-4">
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={crop.image.imageUrl}
                    alt={crop.name}
                    fill
                    className="object-cover"
                    data-ai-hint={crop.image.imageHint}
                  />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold">{crop.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    from {crop.farmerName}
                  </p>
                  <p className="text-sm">Quantity: {order.quantityKg} kg</p>
                  <p className="mt-2 text-lg font-semibold">
                    {formatCurrency(order.totalPrice)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="bg-accent/20 border-accent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <ShieldCheck className="h-6 w-6 text-accent" /> Escrow Payment
              </CardTitle>
              <CardDescription>Secure payment simulation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${isPaymentHeld || isPaymentReleased ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                        <Banknote className="h-5 w-5"/>
                    </div>
                    <div>
                        <p className={`font-medium ${isPaymentHeld || isPaymentReleased ? 'text-primary' : ''}`}>Payment in Escrow</p>
                        <p className="text-sm text-muted-foreground">Funds are held securely.</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${isPaymentReleased ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                        <Banknote className="h-5 w-5"/>
                    </div>
                    <div>
                        <p className={`font-medium ${isPaymentReleased ? 'text-primary' : ''}`}>Payment Released</p>
                        <p className="text-sm text-muted-foreground">Funds sent to farmer upon delivery.</p>
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
