const Preloader = () => {
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-300/95 dark:bg-gray-50/95"
      role="status"
      aria-live="polite"
      aria-label="Application is loading"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(235,244,255,0.35),transparent_42%)] dark:bg-[radial-gradient(circle_at_top,rgba(35,48,68,0.35),transparent_42%)]" />
      <div className="relative flex flex-col items-center gap-2.5 text-center animate-preloader-enter motion-reduce:animate-none">
        <div className="relative size-16" aria-hidden="true">
          <span className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-primary border-r-primary/35 animate-letmegrab-spin motion-reduce:animate-none" />
          <span className="absolute inset-[9px] rounded-full border-[3px] border-transparent border-b-secondary border-l-secondary/40 animate-letmegrab-spin-reverse motion-reduce:animate-none" />
          <span className="absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary animate-letmegrab-pulse motion-reduce:animate-none" />
        </div>
        <p className="mt-1.5 text-[1.05rem] font-bold tracking-[0.03em] text-blue-500">Letmegrab</p>
        <p className="text-[0.82rem] text-secondary">Preparing your workspace...</p>
      </div>
    </div>
  );
};

export default Preloader;
