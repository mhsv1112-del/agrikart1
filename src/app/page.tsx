import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carrot, Handshake } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto flex max-w-4xl flex-col items-center justify-center p-4 py-16 text-center">
      <h1 className="font-headline text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl">
        Welcome to AgriKart
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
        Connecting farmers and distributors seamlessly. Explore available crops or help verify orders.
      </p>
      <div className="mt-12 grid w-full max-w-2xl grid-cols-1 gap-8 md:grid-cols-2">
        <Card className="transform transition-transform hover:scale-105 hover:shadow-xl">
          <CardHeader className="items-center">
            <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
              <Carrot className="h-10 w-10" />
            </div>
            <CardTitle className="font-headline text-2xl">For Distributors</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <p className="text-muted-foreground">
              Browse and order fresh crops directly from local farmers.
            </p>
            <Button asChild className="w-full" size="lg">
              <Link href="/distributor">Explore Crops</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="transform transition-transform hover:scale-105 hover:shadow-xl">
          <CardHeader className="items-center">
            <div className="mb-4 rounded-full bg-accent/20 p-4 text-accent">
               <Handshake className="h-10 w-10" />
            </div>
            <CardTitle className="font-headline text-2xl">For Volunteers</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <p className="text-muted-foreground">
              Help our community by confirming orders and ensuring quality.
            </p>
            <Button asChild className="w-full" variant="secondary" size="lg">
              <Link href="/volunteer">View Orders</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
