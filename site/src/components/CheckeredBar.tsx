export function CheckeredBar({ className = "" }: { className?: string }) {
  return <div className={`checkered h-1.5 w-full ${className}`} aria-hidden />;
}
