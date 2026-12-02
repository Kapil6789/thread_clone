const Loading = () => {
  return (
    <div className="my-10 flex min-h-[50vh] w-full flex-col items-center justify-center gap-4" role="status" aria-label="Loading">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600 dark:border-white/10 dark:border-t-violet-400" />
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-300">Getting things ready</span>
    </div>
  );
};

export default Loading;
