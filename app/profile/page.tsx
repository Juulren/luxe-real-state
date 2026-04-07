import { getProfile } from './actions';
import { ProfileHeader } from '@/components/profile-header';
import { SavedPropertiesContainer } from '@/components/saved-properties-container';
import { ScheduledVisitsList } from '@/components/scheduled-visits-list';
import { AccountPreferences } from '@/components/account-preferences';
import { redirect } from 'next/navigation';
import { fetchFavorites } from '@/lib/user-actions';
import { mockVisits } from '@/lib/mock-data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, Calendar, Settings } from 'lucide-react';

export default async function ProfilePage() {
    const user = await getProfile();
    
    if (!user) {
        redirect('/auth/login');
    }

    const savedProperties = await fetchFavorites(user.id);

    const stats = {
        saved: savedProperties.length,
        visits: mockVisits.filter(v => v.status === 'Upcoming').length,
        sold: user.role === 'Agent' ? 1 : undefined
    };

    return (
        <div className="container mx-auto py-8 px-4">
            <ProfileHeader user={user} stats={stats} />
            
            <Tabs defaultValue="saved" className="space-y-8">
                <TabsList className="bg-[#19322F]/5 p-1 rounded-full border border-[#19322F]/10">
                    <TabsTrigger value="saved" className="rounded-full data-[state=active]:bg-[#006655] data-[state=active]:text-white flex items-center gap-2 px-6">
                        <Heart className="h-4 w-4" /> Saved
                    </TabsTrigger>
                    <TabsTrigger value="visits" className="rounded-full data-[state=active]:bg-[#006655] data-[state=active]:text-white flex items-center gap-2 px-6">
                        <Calendar className="h-4 w-4" /> Visits
                    </TabsTrigger>
                    <TabsTrigger value="settings" className="rounded-full data-[state=active]:bg-[#006655] data-[state=active]:text-white flex items-center gap-2 px-6">
                        <Settings className="h-4 w-4" /> Settings
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="saved" className="space-y-6">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-2xl font-bold font-heading text-[#19322F]">Saved Properties</h2>
                        <span className="text-sm text-muted-foreground">{savedProperties.length} items</span>
                    </div>
                    <SavedPropertiesContainer initialProperties={savedProperties} userId={user.id} />
                </TabsContent>

                <TabsContent value="visits" className="space-y-6">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-2xl font-bold font-heading text-[#19322F]">Scheduled Visits</h2>
                        <span className="text-sm text-muted-foreground">{mockVisits.length} total</span>
                    </div>
                    <ScheduledVisitsList visits={mockVisits} />
                </TabsContent>

                <TabsContent value="settings" className="space-y-6">
                    <AccountPreferences email={user.email} />
                </TabsContent>
            </Tabs>
        </div>
    );
}
