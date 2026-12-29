export default function PageHeader({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="bg-sun">
      <div className="wrap pb-10 pt-8 md:pb-14 md:pt-12">
        <h1 className="display text-[clamp(3rem,13vw,10rem)] uppercase leading-[0.9]!">{title}</h1>
        {lead && <p className="mt-6 max-w-[44ch] text-lg font-medium md:text-xl">{lead}</p>}
      </div>
    </header>
  );
}
