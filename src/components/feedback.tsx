'use client';
import { useState } from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { cn } from '@/lib/cn';

export function Feedback() {
  const [rating, setRating] = useState<'positive' | 'negative' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleRate = async (value: 'positive' | 'negative') => {
    setRating(value);
    setSubmitted(true);

    // You can send feedback to analytics/database here
    // For now, just log it
    console.log('User feedback:', value);
  };

  if (submitted) {
    return (
      <div className="flex items-center gap-2 text-sm text-fd-muted-foreground">
        <span>Thanks for your feedback!</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-fd-muted-foreground">Was this page helpful?</span>
      <div className="flex gap-2">
        <button
          onClick={() => handleRate('positive')}
          className={cn(
            'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors',
            'hover:bg-fd-accent hover:text-fd-accent-foreground',
            'p-2',
            rating === 'positive' && 'bg-fd-accent text-fd-accent-foreground'
          )}
          aria-label="Yes, this page was helpful"
        >
          <ThumbsUp className="size-4" />
        </button>
        <button
          onClick={() => handleRate('negative')}
          className={cn(
            'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors',
            'hover:bg-fd-accent hover:text-fd-accent-foreground',
            'p-2',
            rating === 'negative' && 'bg-fd-accent text-fd-accent-foreground'
          )}
          aria-label="No, this page was not helpful"
        >
          <ThumbsDown className="size-4" />
        </button>
      </div>
    </div>
  );
}
