const Loading = () => {
  return (
    <div className="my-10 flex min-h-[50vh] w-full items-center justify-center" role="status" aria-label="Loading">
      <span className="h-9 w-9 animate-spin rounded-full border-4 border-gray-300 border-t-emerald-500" />
    </div>
  );
};

export default Loading;
