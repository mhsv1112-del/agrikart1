'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { Loader2, Sparkles, Upload } from 'lucide-react';
import { getAiSuggestions } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  cropType: z.string().min(2, { message: 'Crop type is required.' }),
  quantity: z.string().min(1, { message: 'Approximate quantity is required.' }),
  qualityIssues: z.string().min(2, { message: 'Please describe quality issues or enter "None".' }),
  actualWeight: z.coerce.number().min(0.1, { message: 'Actual weight must be greater than 0.' }),
  photo: z.any().refine((files) => files?.length > 0, 'A photo of the crop is required.'),
});

export default function ConfirmationForm() {
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cropType: '',
      quantity: '',
      qualityIssues: '',
      actualWeight: 0,
    },
  });

  const handlePhotoChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadstart = () => {
        setIsAnalyzing(true);
        setPhotoPreview(null);
      };
      reader.onloadend = async (e) => {
        const dataUri = e.target?.result as string;
        setPhotoPreview(dataUri);

        const result = await getAiSuggestions(dataUri);
        setIsAnalyzing(false);

        if (result.success && result.data) {
          form.setValue('cropType', result.data.cropType, { shouldValidate: true });
          form.setValue('quantity', result.data.quantity, { shouldValidate: true });
          form.setValue('qualityIssues', result.data.qualityIssues, { shouldValidate: true });
          toast({
            title: 'AI Assistant',
            description: 'We\'ve pre-filled some fields for you based on the photo.',
          });
        } else {
          toast({
            variant: 'destructive',
            title: 'AI Assistant Error',
            description: result.error || 'Could not analyze the image.',
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
        title: "Order Confirmed!",
        description: "The order has been successfully updated.",
    });
    // In a real app, we would persist this data and redirect.
    router.push('/volunteer');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="photo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Crop Photo</FormLabel>
              <FormControl>
                <div className="flex items-center gap-4">
                  <div className="relative h-32 w-32 flex-shrink-0 rounded-md border-2 border-dashed bg-muted">
                    {photoPreview ? (
                      <Image src={photoPreview} alt="Crop preview" fill className="object-cover rounded-md" />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center text-muted-foreground">
                        <Upload className="h-8 w-8" />
                        <span className="text-xs">Upload Photo</span>
                      </div>
                    )}
                    {isAnalyzing && (
                      <div className="absolute inset-0 flex items-center justify-center rounded-md bg-black/50">
                        <Loader2 className="h-8 w-8 animate-spin text-white" />
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      id="photo-upload"
                      onChange={(e) => {
                        field.onChange(e.target.files);
                        handlePhotoChange(e);
                      }}
                    />
                    <Button type="button" variant="secondary" asChild>
                      <label htmlFor="photo-upload">
                        {photoPreview ? 'Change Photo' : 'Upload Photo'}
                      </label>
                    </Button>
                    <FormDescription>
                      Our AI will analyze the photo to suggest details.
                    </FormDescription>
                  </div>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="rounded-lg border bg-background p-4 space-y-4 relative">
          <div className="absolute -top-3 right-4 flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
            <Sparkles className="h-3 w-3" />
            AI Suggestions
          </div>
          <FormField
            control={form.control}
            name="cropType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Crop Type</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Tomatoes" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Approximate Quantity</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 5-6 crates" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="qualityIssues"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Notable Quality Issues</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., Some are overripe, or None" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
            control={form.control}
            name="actualWeight"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Actual Weight (kg)</FormLabel>
                <FormControl>
                  <Input type="number" step="0.1" placeholder="Enter the final weight" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

        <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          Submit Confirmation
        </Button>
      </form>
    </Form>
  );
}
