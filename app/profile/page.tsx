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
        <div className="max-w-7xl mx-auto py-12 px-6 lg:px-8">
            <ProfileHeader user={user} stats={stats} />
            
            <Tabs defaultValue="saved" className="space-y-10 mt-12">
                <TabsList className="bg-nordic-dark/5 p-1 rounded-full border border-nordic-dark/10 w-fit">
                    <TabsTrigger value="saved" className="rounded-full data-[state=active]:bg-mosque data-[state=active]:text-white flex items-center gap-2 px-8 py-2.5 text-sm font-semibold">
                        <Heart className="size-4" /> Saved
                    </TabsTrigger>
                    <TabsTrigger value="visits" className="rounded-full data-[state=active]:bg-mosque data-[state=active]:text-white flex items-center gap-2 px-8 py-2.5 text-sm font-semibold">
                        <Calendar className="size-4" /> Visits
                    </TabsTrigger>
                    <TabsTrigger value="settings" className="rounded-full data-[state=active]:bg-mosque data-[state=active]:text-white flex items-center gap-2 px-8 py-2.5 text-sm font-semibold">
                        <Settings className="size-4" /> Settings
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="saved" className="space-y-8 outline-none">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-2xl font-light text-nordic-dark dark:text-white">Saved Properties</h2>
                        <span className="text-sm text-nordic-muted font-medium">{savedProperties.length} items</span>
                    </div>
                    <SavedPropertiesContainer initialProperties={savedProperties} userId={user.id} />
                </TabsContent>

                <TabsContent value="visits" className="space-y-8 outline-none">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-2xl font-light text-nordic-dark dark:text-white">Scheduled Visits</h2>
                        <span className="text-sm text-nordic-muted font-medium">{mockVisits.length} total</span>
                    </div>
                    <ScheduledVisitsList visits={mockVisits} />
                </TabsContent>

                <TabsContent value="settings" className="space-y-8 outline-none">
                    <AccountPreferences email={user.email} />
                </TabsContent>
            </Tabs>
        </div>
    );
}
