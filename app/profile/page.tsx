import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProfilePage() {
    return (
        <div className="container mx-auto py-8 px-4">
            <header className="mb-8">
                <h1 className="text-3xl font-bold font-heading">User Profile</h1>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Profile Header Shell */}
                <Card className="md:col-span-3">
                    <CardHeader>
                        <CardTitle>Profile Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Profile information will be displayed here.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
