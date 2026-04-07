import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { User } from '@/lib/user-actions';
import { MapPin, Edit2, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProfileEditDialog } from './profile-edit-dialog';

interface ProfileHeaderProps {
    user: User;
    stats: {
        saved: number;
        visits: number;
        sold?: number;
    };
}

export function ProfileHeader({ user, stats }: ProfileHeaderProps) {
    const memberSinceYear = user.created_at 
        ? new Date(user.created_at).getFullYear() 
        : new Date().getFullYear();

    const formatStat = (num: number) => num < 10 ? `0${num}` : `${num}`;

    return (
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-16 bg-[#D9ECC8] p-8 rounded-3xl shadow-sm border border-[#19322F]/5">
            <div className="flex items-center gap-6">
                <div className="relative group">
                    <Avatar className="w-24 h-24 lg:w-32 lg:h-32 border-4 border-white shadow-lg">
                        <AvatarImage src={user.avatar_url} alt={user.full_name} className="object-cover" />
                        <AvatarFallback className="bg-[#006655] text-white text-2xl font-bold">
                            {user.full_name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                    </Avatar>
                    <Button 
                        size="icon" 
                        className="absolute bottom-0 right-0 w-8 h-8 lg:w-10 lg:h-10 bg-[#006655] text-white rounded-full flex items-center justify-center hover:bg-[#19322F] transition-colors shadow-md border-none"
                        aria-label="Edit profile picture"
                    >
                        <Camera className="w-4 h-4 lg:w-5 lg:h-5" />
                    </Button>
                </div>
                <div className="space-y-3">
                    <div>
                        <h1 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#19322F] mb-1">{user.full_name}</h1>
                        <p className="text-[#19322F]/70 font-light flex items-center gap-2">
                            <MapPin className="w-4 h-4" /> {user.location || 'San Francisco, CA'}
                            <span className="mx-2">•</span>
                            Member since {memberSinceYear}
                        </p>
                    </div>
                    <ProfileEditDialog user={user} />
                </div>
            </div>
            
            <div className="flex gap-6 lg:gap-12 bg-white px-8 py-4 rounded-xl shadow-sm border border-[#19322F]/5">
                <div className="text-center">
                    <div className="text-2xl font-bold text-[#19322F]">{stats.saved}</div>
                    <div className="text-xs uppercase tracking-wider text-[#19322F]/50 font-medium">Saved</div>
                </div>
                <div className="w-px bg-[#19322F]/10"></div>
                <div className="text-center">
                    <div className="text-2xl font-bold text-[#006655]">{formatStat(stats.visits)}</div>
                    <div className="text-xs uppercase tracking-wider text-[#19322F]/50 font-medium">Visits</div>
                </div>
                {stats.sold !== undefined && (
                    <>
                        <div className="w-px bg-[#19322F]/10"></div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-[#19322F]">{stats.sold}</div>
                            <div className="text-xs uppercase tracking-wider text-[#19322F]/50 font-medium">Sold</div>
                        </div>
                    </>
                )}
            </div>
        </header>
    );
}
