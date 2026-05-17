import { motion } from 'framer-motion';

export function CardSkeleton() {
  return (
    <div className="glass-card rounded-2xl p-6 animate-pulse">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-xl skeleton-shimmer" />
        <div className="flex-1">
          <div className="h-4 w-32 skeleton-shimmer rounded mb-2" />
          <div className="h-3 w-24 skeleton-shimmer rounded" />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-14 skeleton-shimmer rounded-lg" />
        ))}
      </div>
    </div>
  );
}

export function ChatSkeleton() {
  return (
    <div className="space-y-3 p-3">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-3 animate-pulse">
          <div className="w-11 h-11 rounded-full skeleton-shimmer" />
          <div className="flex-1">
            <div className="h-3.5 w-28 skeleton-shimmer rounded mb-2" />
            <div className="h-3 w-44 skeleton-shimmer rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-20 pb-24 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <div className="h-8 w-48 skeleton-shimmer rounded mb-2" />
        <div className="h-4 w-72 skeleton-shimmer rounded mb-8" />
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
