'use client';

import type { OrderStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Check, Package, Rocket, ShoppingCart, Truck } from 'lucide-react';

const statuses: {
  id: OrderStatus;
  name: string;
  icon: React.ElementType;
}[] = [
  { id: 'Placed', name: 'Order Placed', icon: ShoppingCart },
  { id: 'Confirmed', name: 'Order Confirmed', icon: Check },
  { id: 'Pickup', name: 'Out for Pickup', icon: Truck },
  { id: 'Delivered', name: 'Delivered', icon: Package },
];

type OrderStatusTrackerProps = {
  currentStatus: OrderStatus;
};

export default function OrderStatusTracker({ currentStatus }: OrderStatusTrackerProps) {
  const currentStatusIndex = statuses.findIndex((s) => s.id === currentStatus);

  return (
    <div className="w-full">
      <div className="flex items-center">
        {statuses.map((status, index) => {
          const isCompleted = index < currentStatusIndex;
          const isCurrent = index === currentStatusIndex;
          const isFuture = index > currentStatusIndex;

          return (
            <div key={status.id} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300',
                    isCompleted || isCurrent
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-muted-foreground bg-background text-muted-foreground'
                  )}
                >
                  <status.icon className="h-5 w-5" />
                </div>
                <p
                  className={cn(
                    'mt-2 text-center text-xs font-medium sm:text-sm',
                    isCurrent ? 'text-primary' : 'text-muted-foreground'
                  )}
                >
                  {status.name}
                </p>
              </div>

              {index < statuses.length - 1 && (
                <div
                  className={cn(
                    'h-1 flex-1 transition-colors duration-300',
                    isCompleted ? 'bg-primary' : 'bg-muted'
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
