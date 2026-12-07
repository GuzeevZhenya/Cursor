import type { LessonBlock } from "@/lib/lessons";

export function LessonBody({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <div className="space-y-4 text-[15px] leading-7">
      {blocks.map((block, index) => {
        if (block.kind === "h2") {
          return (
            <h2 key={index} className="pt-4 font-heading text-2xl">
              {block.text}
            </h2>
          );
        }
        if (block.kind === "p") {
          return <p key={index}>{block.text}</p>;
        }
        if (block.kind === "ul") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.kind === "note") {
          return (
            <p key={index} className="rounded-xl bg-accent px-4 py-3 text-accent-foreground">
              {block.text}
            </p>
          );
        }
        if (block.kind === "formula") {
          return (
            <figure key={index} className="rounded-xl bg-foreground px-4 py-3 text-background">
              <figcaption className="text-xs tracking-wide text-background/70">{block.title}</figcaption>
              <pre className="mt-1 overflow-x-auto font-mono text-sm">{block.text}</pre>
            </figure>
          );
        }
        return (
          <figure key={index} className="overflow-x-auto">
            <figcaption className="mb-2 text-sm text-muted-foreground">{block.caption}</figcaption>
            <table className="w-full min-w-[32rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  {block.headers.map((header) => (
                    <th key={header} className="px-2 py-2 font-medium">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.join("|")} className="border-b border-border/70">
                    {row.map((cell, cellIndex) => (
                      <td key={`${cell}-${cellIndex}`} className="px-2 py-2 align-top">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
        );
      })}
    </div>
  );
}
