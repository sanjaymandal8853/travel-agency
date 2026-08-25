function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-sky-500">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-black text-slate-900 md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 leading-7 text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;