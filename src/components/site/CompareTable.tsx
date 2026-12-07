import { cn } from "@/lib/utils";
import type { CompareTable as Table } from "@/content/types";

/** Jämförelsetabell. LeTrend-kolumnen är markerad. Rullar i sidled på små skärmar. */
const CompareTable = ({ table, className }: { table: Table; className?: string }) => (
  <div className={cn("-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0", className)}>
    <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left text-sm">
      <thead>
        <tr>
          <th scope="col" className="w-[19%] pb-4 pr-4 align-bottom font-normal">
            <span className="sr-only">Vad jämförs</span>
          </th>
          {table.columns.map((c, i) => (
            <th
              key={c}
              scope="col"
              className={cn(
                "px-4 pb-4 pt-5 align-bottom font-display text-base font-semibold tracking-[-0.01em]",
                i === table.highlight ? "rounded-t-3xl bg-ink text-paper" : "text-ink",
              )}
            >
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row, r) => (
          <tr key={row.label}>
            <th scope="row" className="border-t border-border py-4 pr-4 align-top text-[0.8125rem] font-medium text-ink-3">
              {row.label}
            </th>
            {row.values.map((v, i) => (
              <td
                key={i}
                className={cn(
                  "px-4 py-4 align-top leading-snug",
                  i === table.highlight
                    ? cn("bg-ink font-medium text-paper", r > 0 && "border-t border-white/10", r === table.rows.length - 1 && "rounded-b-3xl pb-6")
                    : "border-t border-border text-ink-2",
                )}
              >
                {v}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {table.footnote && <p className="mt-4 text-xs text-ink-3">{table.footnote}</p>}
  </div>
);

export default CompareTable;
