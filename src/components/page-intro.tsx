export function PageIntro({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return (
    <header className="max-w-3xl space-y-3">
      <p className="text-sm tracking-wide text-muted-foreground uppercase">{kicker}</p>
      <h1 className="font-heading text-4xl leading-tight">{title}</h1>
      <p className="text-lg leading-8 text-muted-foreground">{text}</p>
    </header>
  );
}
