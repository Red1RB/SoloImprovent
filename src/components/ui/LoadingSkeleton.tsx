"use client";

import { cn } from "@/utils/cn";

interface SkeletonProps {
  className?: string;
  lines?: number;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-white/5",
        className
      )}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-white/5 bg-shadow-card p-4 animate-pulse">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-white/5" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-white/5 rounded w-3/4" />
          <div className="h-3 bg-white/5 rounded w-1/2" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-white/5 rounded w-full" />
        <div className="h-3 bg-white/5 rounded w-5/6" />
        <div className="h-3 bg-white/5 rounded w-4/6" />
      </div>
    </div>
  );
}

export function QuestSkeleton() {
  return (
    <div className="rounded-2xl border border-white/5 bg-shadow-card p-4 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-white/5 shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-white/5 rounded w-3/4" />
          <div className="h-3 bg-white/5 rounded w-1/2" />
        </div>
        <div className="w-16 h-8 rounded-lg bg-white/5" />
      </div>
      <div className="mt-3 h-1.5 bg-white/5 rounded-full" />
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      {/* Header */}
      <div className="rounded-2xl border border-white/5 bg-shadow-card p-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-white/5 shrink-0" />
          <div className="flex-1 space-y-3">
            <div className="h-5 bg-white/5 rounded w-2/3" />
            <div className="h-3 bg-white/5 rounded w-1/3" />
            <div className="h-2 bg-white/5 rounded w-full" />
          </div>
        </div>
      </div>
      {/* Stats */}
      <div className="rounded-2xl border border-white/5 bg-shadow-card p-4 space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="space-y-1.5">
            <div className="flex justify-between">
              <div className="h-3 bg-white/5 rounded w-24" />
              <div className="h-3 bg-white/5 rounded w-8" />
            </div>
            <div className="h-2 bg-white/5 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
