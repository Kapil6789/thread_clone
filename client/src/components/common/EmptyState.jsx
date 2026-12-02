const EmptyState = ({ eyebrow = "A fresh start", title, description, icon = "✳" }) => (
  <section className="mx-auto my-7 w-[min(100%-2rem,50rem)] rounded-3xl border border-dashed border-violet-200 bg-white/75 px-6 py-10 text-center shadow-sm dark:border-white/15 dark:bg-white/[0.03]">
    <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 via-violet-600 to-violet-500 text-2xl font-black text-white shadow-lg shadow-violet-500/20">{icon}</span>
    <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300">{eyebrow}</p>
    <h2 className="mt-2 text-xl font-black tracking-tight text-slate-900 dark:text-white">{title}</h2>
    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p>
  </section>
);

export default EmptyState;
