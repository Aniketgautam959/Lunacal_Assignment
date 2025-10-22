import { TabsWidget } from '@/components/TabsWidget';
import { GalleryWidget } from '@/components/GalleryWidget';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E1E1E] to-[#222222] p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-screen">
          {/* Left column - intentionally empty */}
          <div className="hidden lg:block">
            {/* Empty space as per requirements */}
          </div>
          
          {/* Right column - widgets */}
          <div className="space-y-8">
            <TabsWidget />
            <GalleryWidget />
          </div>
        </div>
      </div>
    </div>
  );
}