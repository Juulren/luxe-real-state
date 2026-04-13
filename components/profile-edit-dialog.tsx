'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, updateUser } from '@/lib/user-actions';
import { Edit2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

const profileSchema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  location: z.string().min(2, 'Location must be at least 2 characters'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

interface ProfileEditDialogProps {
  user: User;
}

/**
 * Dialog for editing user profile information.
 */
export function ProfileEditDialog({ user }: ProfileEditDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const router = useRouter();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      full_name: user.full_name,
      location: user.location || '',
    },
  });

  const onSubmit = async (data: ProfileFormValues) => {
    setIsSubmitting(true);
    const error = await updateUser(user.id, data);
    setIsSubmitting(false);

    if (error) {
      alert('Failed to update profile: ' + error.message);
    } else {
      setOpen(false);
      router.refresh();
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={(props) => (
          <button
            {...props}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "rounded-full flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-mosque cursor-pointer"
            )}
          >
            <Edit2 data-icon="inline-start" className="size-3.5" /> Edit Profile
          </button>
        )}
      />
      <DialogContent className="sm:max-w-[425px] rounded-[2rem] border shadow-premium bg-white dark:bg-card">
        <DialogHeader>
          <DialogTitle className="text-2xl font-light text-nordic-dark dark:text-white">Edit Profile</DialogTitle>
          <DialogDescription className="text-nordic-muted">
            Update your name and location shown on your profile.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 py-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="full_name" className="text-xs font-bold uppercase tracking-widest text-nordic-muted">Full Name</Label>
            <Input id="full_name" {...form.register('full_name')} className="rounded-xl border-nordic-dark/10 focus-visible:ring-mosque" />
            {form.formState.errors.full_name && (
              <p className="text-xs text-destructive">{form.formState.errors.full_name.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="location" className="text-xs font-bold uppercase tracking-widest text-nordic-muted">Location</Label>
            <Input id="location" {...form.register('location')} placeholder="City, State" className="rounded-xl border-nordic-dark/10 focus-visible:ring-mosque" />
            {form.formState.errors.location && (
              <p className="text-xs text-destructive">{form.formState.errors.location.message}</p>
            )}
          </div>
          <DialogFooter className="pt-4">
            <Button 
              type="submit" 
              disabled={isSubmitting} 
              className="rounded-xl bg-mosque hover:bg-mosque/90 text-white font-bold h-12 shadow-lg shadow-mosque/20 border-none"
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
