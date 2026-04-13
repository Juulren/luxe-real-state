'use client';

import * as React from 'react';
import { Property } from '@/lib/mock-data';
import { PropertyGrid } from './property-grid';
import { Button } from './ui/button';
import { buttonVariants } from './ui/button-variants';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';

interface HomePropertySectionProps {
  initialProperties: Property[];
}

export function HomePropertySection({ initialProperties }: HomePropertySectionProps) {
  const [filter, setFilter] = React.useState('all');
  const [displayCount, setDisplayCount] = React.useState(8);

  const filteredProperties = React.useMemo(() => {
    if (filter === 'all') return initialProperties;
    return initialProperties.filter(p => 
      filter === 'buy' ? p.status === 'For Sale' : p.status === 'For Rent'
    );
  }, [initialProperties, filter]);

  const visibleProperties = filteredProperties.slice(0, displayCount);

  return (
    <section>
      <div className="flex items-end justify-between mb-10">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl md:text-4xl font-light text-nordic-dark dark:text-white tracking-tight">New in Market</h2>
          <p className="text-nordic-muted text-base">Fresh opportunities added this week.</p>
        </div>
        <div className="hidden md:flex bg-white dark:bg-white/5 p-1 rounded-xl border border-nordic-dark/5 shadow-sm">
          <ToggleGroup 
            type="single" 
            value={filter} 
            onValueChange={(val) => val && setFilter(val)}
            className="gap-0"
          >
            <ToggleGroupItem value="all" className="px-6 py-2 rounded-lg text-sm font-semibold data-[state=on]:bg-nordic-dark data-[state=on]:text-white">All</ToggleGroupItem>
            <ToggleGroupItem value="buy" className="px-6 py-2 rounded-lg text-sm font-medium data-[state=on]:bg-nordic-dark data-[state=on]:text-white">Buy</ToggleGroupItem>
            <ToggleGroupItem value="rent" className="px-6 py-2 rounded-lg text-sm font-medium data-[state=on]:bg-nordic-dark data-[state=on]:text-white">Rent</ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
      
      <PropertyGrid properties={visibleProperties} />
      
      {displayCount < filteredProperties.length && (
        <div className="mt-16 text-center">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => setDisplayCount(prev => prev + 4)}
            className="px-10 py-6 rounded-xl border-nordic-dark/10 hover:border-mosque hover:text-mosque text-nordic-dark bg-white dark:bg-white/5 font-medium transition-all hover:shadow-md"
          >
            Load more properties
          </Button>
        </div>
      )}
    </section>
  );
}
