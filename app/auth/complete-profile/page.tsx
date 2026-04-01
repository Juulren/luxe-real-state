import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CompletionForm } from './completion-form';

/**
 * Page for new social users to complete their profile.
 */
export default function CompleteProfilePage() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-muted/30 p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-2xl font-heading">Complete Your Profile</CardTitle>
                    <CardDescription>
                        Please provide a few more details to finish setting up your account.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <CompletionForm />
                </CardContent>
            </Card>
        </div>
    );
}
