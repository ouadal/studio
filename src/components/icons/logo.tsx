import { Share2 } from 'lucide-react';

export function Logo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const sizeClasses = {
    sm: 'h-10 w-10',
    md: 'h-14 w-14',
  };
  const iconSizeClasses = {
    sm: 'h-5 w-5',
    md: 'h-6 w-6',
  };

  return (
    <div
      className={`flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-full ${sizeClasses[size]}`}
    >
      <Share2 className={iconSizeClasses[size]} />
    </div>
  );
}
