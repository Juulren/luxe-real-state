'use client';

import { User } from '@/lib/user-actions';
import { MapPin, Edit2, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-16 bg-hint-green p-10 rounded-[2.5rem] shadow-sm border border-nordic-dark/5">
            <div className="flex items-center gap-8">
                <div className="relative group">
                    <Avatar className="w-28 h-28 lg:w-36 lg:h-32 border-4 border-white shadow-xl">
                        <AvatarImage src={user.avatar_url} alt={user.full_name} className="object-cover" />
                        <AvatarFallback className="bg-mosque text-white text-3xl font-bold">
                            {user.full_name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                    </Avatar>
                    <Button 
                        size="icon" 
                        className="absolute bottom-0 right-0 w-10 h-10 bg-mosque text-white rounded-full flex items-center justify-center hover:bg-nordic-dark transition-all shadow-lg border-none"
                        aria-label="Edit profile picture"
                    >
                        <Camera className="w-5 h-5" />
                    </Button>
                </div>
                <div className="space-y-4">
                    <div>
                        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-nordic-dark mb-2">{user.full_name}</h1>
                        <p className="text-nordic-dark/60 font-light flex items-center gap-2 text-lg">
                            <MapPin className="w-5 h-5 text-mosque/60" /> {user.location || 'San Francisco, CA'}
                            <span className="mx-2 opacity-30">•</span>
                            Member since {memberSinceYear}
                        </p>
                    </div>
                    <ProfileEditDialog user={user} />
                </div>
            </div>

            <div className="flex gap-8 lg:gap-16 bg-white px-10 py-6 rounded-3xl shadow-soft border border-nordic-dark/5">
                <div className="text-center">
                    <div className="text-3xl font-bold text-nordic-dark">{formatStat(stats.saved)}</div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-nordic-dark/40 font-bold mt-1">Saved</div>
                </div>
                <div className="w-px bg-nordic-dark/10 h-12 self-center"></div>
                <div className="text-center">
                    <div className="text-3xl font-bold text-mosque">{formatStat(stats.visits)}</div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-nordic-dark/40 font-bold mt-1">Visits</div>
                </div>
                {stats.sold !== undefined && (
                    <>
                        <div className="w-px bg-nordic-dark/10 h-12 self-center"></div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-nordic-dark">{formatStat(stats.sold)}</div>
                            <div className="text-[10px] uppercase tracking-[0.2em] text-nordic-dark/40 font-bold mt-1">Sold</div>
                        </div>
                    </>
                )}
            </div>
        </header>
    );
}
