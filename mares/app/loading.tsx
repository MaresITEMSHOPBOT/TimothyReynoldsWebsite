import { Skeleton } from "@/components/ui/skeleton";

export default function RootLoading() {
  return (
    <div className="container-page flex min-h-[60dvh] flex-col gap-6 pt-32">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-24 w-3/4" />
      <Skeleton className="h-12 w-full max-w-xl" />
      <div className="grid grid-cols-1 gap-4 pt-6 md:grid-cols-3">
        <Skeleton className="aspect-[4/5] w-full" />
        <Skeleton className="aspect-[4/5] w-full" />
        <Skeleton className="aspect-[4/5] w-full" />
      </div>
    </div>
  );
}
