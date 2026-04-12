'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const preferencesSchema = z.object({
  email: z.string().email(),
  language: z.string().min(1),
  currency: z.string().min(1),
  notifications: z.boolean(),
});

type PreferencesFormValues = z.infer<typeof preferencesSchema>;

interface AccountPreferencesProps {
  email: string;
}

/**
 * Component for user account preferences and settings.
 */
export function AccountPreferences({ email }: AccountPreferencesProps) {
  const form = useForm<PreferencesFormValues>({
    resolver: zodResolver(preferencesSchema),
    defaultValues: {
      email: email,
      language: 'en',
      currency: 'USD',
      notifications: true,
    },
  });

  const onSubmit = async (data: PreferencesFormValues) => {
    console.log('Preferences updated:', data);
    alert('Preferences updated successfully');
  };

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0 pt-0">
          <CardTitle className="text-2xl font-bold text-[#19322F]">Account Preferences</CardTitle>
          <CardDescription>Manage your account settings and preferences.</CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  {...form.register('email')}
                  disabled
                  className="bg-muted/50 border-[#19322F]/10"
                />
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                  Contact support to change your email
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="language">Preferred Language</Label>
                <Select
                  defaultValue={form.getValues('language')}
                  onValueChange={(v) => form.setValue('language', v || 'en')}
                >
                  <SelectTrigger id="language" className="border-[#19322F]/10">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English (US)</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="currency">Display Currency</Label>
                <Select
                  defaultValue={form.getValues('currency')}
                  onValueChange={(v) => form.setValue('currency', v || 'USD')}
                >
                  <SelectTrigger id="currency" className="border-[#19322F]/10">
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                    <SelectItem value="GBP">GBP (£)</SelectItem>
                    <SelectItem value="CAD">CAD ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="pt-4 border-t border-[#19322F]/10">
              <Button type="submit" className="rounded-full px-8 bg-[#006655] hover:bg-[#19322F]">
                Save Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="border-destructive/20 bg-destructive/5">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-destructive">Danger Zone</CardTitle>
          <CardDescription>Actions that cannot be undone.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive" className="rounded-full px-8">
            Delete Account
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

