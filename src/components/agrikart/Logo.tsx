import { Leaf, ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2 text-primary', className)}>
      <Leaf className="h-7 w-7" />
      <span className="font-headline text-2xl font-bold tracking-tight">
        AgriKart
      </span>
    </div>
  );
}
