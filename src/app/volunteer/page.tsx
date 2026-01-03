import { getCropById, mockOrders } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

export default function VolunteerPage() {
  const ordersToConfirm = mockOrders.filter((order) => order.status === 'Placed');

  return (
    <div className="container mx-auto p-4 py-8">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold text-accent md:text-4xl">
          Orders for Confirmation
        </h1>
        <p className="text-muted-foreground">
          Thank you for helping our farming community!
        </p>
      </div>

      {ordersToConfirm.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ordersToConfirm.map((order) => {
            const crop = getCropById(order.cropId);
            if (!crop) return null;

            return (
              <Card key={order.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className='font-headline'>{order.id}</CardTitle>
                        <CardDescription>
                            for {order.distributorName}
                        </CardDescription>
                    </div>
                    <Badge variant={order.status === 'Placed' ? 'destructive' : 'default'} className="bg-accent text-accent-foreground">
                        {order.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md">
                      <Image
                        src={crop.image.imageUrl}
                        alt={crop.name}
                        fill
                        className="object-cover"
                        data-ai-hint={crop.image.imageHint}
                      />
                    </div>
                    <div>
                      <p className="font-semibold">{crop.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.quantityKg} kg requested
                      </p>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    <Link href={`/volunteer/confirm/${order.id}`}>
                      Confirm Order
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
          <p className="text-muted-foreground">
            No orders are currently waiting for confirmation. Great job!
          </p>
        </div>
      )}
    </div>
  );
}
