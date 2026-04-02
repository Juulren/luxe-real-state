import { getProfile } from './actions';
import { ProfileHeader } from '@/components/profile-header';
import { redirect } from 'next/navigation';

export default async function ProfilePage() {
    const user = await getProfile();
    
    if (!user) {
        redirect('/auth/login');
    }

    // Mock stats for now
    const stats = {
        saved: 12,
        visits: 3,
        sold: 1
    };

    return (
        <div className="container mx-auto py-8 px-4">
            <ProfileHeader user={user} stats={stats} />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Tabbed content will go here */}
            </div>
        </div>
    );
}
