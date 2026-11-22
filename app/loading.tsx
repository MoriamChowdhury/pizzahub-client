import BubbleLoader from "@/components/shared/BubbleLoader";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <BubbleLoader />
    </div>
  );
}