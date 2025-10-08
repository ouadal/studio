'use client';
import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

export function LastUpdated({ timestamp }: { timestamp: number }) {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    setTimeAgo(formatDistanceToNow(new Date(timestamp), { addSuffix: true }));
  }, [timestamp]);

  if (!timeAgo) {
    return null;
  }

  return <span>Updated {timeAgo}</span>;
}
