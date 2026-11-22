import BubbleLoader from "@/components/shared/BubbleLoader";

export default function AuthLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <BubbleLoader />
    </div>
  );
}
