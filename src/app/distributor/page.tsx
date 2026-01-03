'use client';

import { mockCrops } from '@/lib/data';
import CropCard from '@/components/agrikart/CropCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function DistributorPage() {
  const crops = mockCrops;
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <div className="container mx-auto p-4 py-8">
      <div className="mb-8 space-y-4">
        <h1 className="font-headline text-3xl font-bold text-primary md:text-4xl">
          Available Crops Nearby
        </h1>
        <div className="flex max-w-lg flex-col gap-2 sm:flex-row">
          <Input placeholder="Enter pincode..." className="bg-white" />
          <Button variant="secondary">
            <MapPin className="mr-2 h-4 w-4" /> Use my location
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {crops.map((crop) => (
          <CropCard key={crop.id} crop={crop} />
        ))}
      </div>
    </div>
  );
}
