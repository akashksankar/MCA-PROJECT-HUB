export function LoadingSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-xl p-5 animate-pulse"
        >
          <div className="h-3.5 w-2/3 bg-[#EAECEF] dark:bg-[#2C2F36] rounded mb-3" />
          <div className="h-5 w-4/5 bg-[#D4D7DD] dark:bg-[#2C2F36] rounded mb-3" />
          <div className="h-3.5 w-full bg-[#EAECEF] dark:bg-[#2C2F36] rounded mb-2" />
          <div className="h-3.5 w-5/6 bg-[#EAECEF] dark:bg-[#2C2F36] rounded mb-5" />
          <div className="h-3 w-3/4 bg-[#EAECEF] dark:bg-[#2C2F36] rounded mb-5" />
          <div className="flex gap-2.5 pt-3 border-t border-[#EAECEF] dark:border-[#2C2F36]">
            <div className="h-9 flex-1 bg-[#EAECEF] dark:bg-[#2C2F36] rounded-lg" />
            <div className="h-9 flex-1 bg-[#EAECEF] dark:bg-[#2C2F36] rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}
