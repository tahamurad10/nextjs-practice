export default function Loading() {
  return (
    <section className="flex flex-1 min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
          {/* Left Side: Spinner & Text */}
          <div className="flex-1">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600"></div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                  Loading
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  Preparing your content
                </h2>
              </div>
            </div>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
              Please wait while we fetch the latest page data and build the
              experience for you.
            </p>
          </div>

          {/* Right Side: Skeleton Loading Bars */}
          <div className="flex-1 space-y-4">
            <div className="h-4 w-3/4 animate-pulse rounded-full bg-slate-200"></div>
            <div className="h-4 w-full animate-pulse rounded-full bg-slate-200"></div>
            <div className="h-4 w-5/6 animate-pulse rounded-full bg-slate-200"></div>
            <div className="h-24 w-full animate-pulse rounded-2xl bg-slate-100"></div>
          </div>
        </div>
      </div>
    </section>
  );
}