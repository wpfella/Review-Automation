import React from 'react';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => {
  return (
    <div
      className={`animate-pulse bg-gray-200/80 rounded-md ${className}`}
      aria-hidden="true"
    />
  );
};

export const SocialProofSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-10 shadow-sm space-y-6">
      <div className="flex items-center gap-2">
        <Skeleton className="w-24 h-5" />
        <Skeleton className="w-32 h-4" />
      </div>
      <Skeleton className="w-full h-16" />
      <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="w-32 h-5" />
          <Skeleton className="w-48 h-4" />
        </div>
        <Skeleton className="w-28 h-6 rounded-full" />
      </div>
    </div>
  );
};

export const BookingSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <Skeleton className="w-48 h-6" />
        <Skeleton className="w-24 h-5" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 space-y-3">
          <Skeleton className="w-32 h-4" />
          <Skeleton className="w-full h-12" />
          <Skeleton className="w-full h-12" />
          <Skeleton className="w-full h-12" />
        </div>
        <div className="md:col-span-7 space-y-3">
          <Skeleton className="w-40 h-4" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} className="h-10 rounded-lg" />
            ))}
          </div>
          <Skeleton className="w-full h-12 mt-6 rounded-xl" />
        </div>
      </div>
    </div>
  );
};
