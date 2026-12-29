/** Kasten unter der Einleitung mit direkten Wegen zu offiziellen Seiten. */
export default function GuideLinks({ heading, items, note }: {
  heading: string;
  items: { label: string; href: string }[];
  /** Stand oder Einschränkung, steht unter den Links. */
  note: string;
}) {
  return (
    <section className="mt-10 max-w-3xl rounded-lg border border-hairline bg-offwhite p-6 sm:p-8">
      <h2 className="font-display text-2xl tracking-wide text-ink sm:text-3xl">{heading}</h2>
      <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
        {items.map(({ label, href }) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="block py-2.5 text-ink underline underline-offset-4 hover:text-red">
              {label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-graphite">{note}</p>
    </section>
  );
}
