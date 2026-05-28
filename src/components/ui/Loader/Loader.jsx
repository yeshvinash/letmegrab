const Loader = ({ label = "Loading..." }) => {
  return (
    <div className="flex min-h-[40vh] w-full items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative size-16" aria-hidden="true">
          <span className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-primary border-r-primary/35 animate-letmegrab-spin motion-reduce:animate-none" />
          <span className="absolute inset-[9px] rounded-full border-[3px] border-transparent border-b-secondary border-l-secondary/40 animate-letmegrab-spin-reverse motion-reduce:animate-none" />
          <span className="absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary animate-letmegrab-pulse motion-reduce:animate-none" />
        </div>
        <p className="text-sm font-medium tracking-wide text-secondary">{label}</p>
      </div>
    </div>
  );
};

export default Loader;
