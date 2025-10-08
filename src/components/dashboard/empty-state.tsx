import { Share2 } from 'lucide-react';
import { AddDeviceDialog } from './add-device-dialog';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center h-[400px]">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted mb-6">
        <Share2 className="h-10 w-10 text-muted-foreground" />
      </div>
      <h3 className="text-2xl font-semibold tracking-tight font-headline">
        No devices yet
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        You can start managing devices as soon as you add one.
      </p>
      <div className="mt-6">
        <AddDeviceDialog />
      </div>
    </div>
  );
}
