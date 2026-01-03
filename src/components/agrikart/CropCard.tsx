import type { Crop } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '../ui/button';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';
import { Home, Package } from 'lucide-react';

type CropCardProps = {
  crop: Crop;
};

export default function CropCard({ crop }: CropCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={crop.image.imageUrl}
            alt={crop.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            data-ai-hint={crop.image.imageHint}
          />
        </div>
        <div className="p-4">
          <div className="font-headline text-xl font-semibold">{crop.name}</div>
          <CardDescription>by {crop.farmerName}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4 pt-0">
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Home className="h-4 w-4" />
            <span>{crop.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            <span>{crop.availableQuantityKg} kg available</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between bg-muted/50 p-4">
        <p className="text-lg font-bold text-primary">
          {formatCurrency(crop.pricePerKg)}
          <span className="text-sm font-normal text-muted-foreground">/kg</span>
        </p>
        <Button asChild>
          <Link href={`/distributor/order/${crop.id}`}>Order Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
