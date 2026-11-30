type BlogComparisonTableProps = {
  caption?: string;
  labelledBy?: string;
  headers?: string[];
  rows: string[][];
  totalRow?: string[];
  compact?: boolean;
};

export function BlogComparisonTable({ caption, labelledBy, headers, rows, totalRow, compact = false }: BlogComparisonTableProps) {
  const tableWidth = compact ? "min-w-0" : "min-w-[520px]";

  return (
    <div role="region" aria-label={caption} aria-labelledby={labelledBy} tabIndex={0} className="overflow-x-auto rounded-xl border border-[#CDEECD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E50]">
      <table className={`w-full ${tableWidth} border-collapse text-left`}>
        {caption && <caption className="bg-[#EEF8EE] p-4 text-left font-medium text-[#164E50]">{caption}</caption>}
        {headers && (
          <thead className="bg-[#fbfbf8]">
            <tr>{headers.map(header => <th key={header} scope="col" className="p-4">{header}</th>)}</tr>
          </thead>
        )}
        <tbody>
          {rows.map(row => (
            <tr key={row[0]} className="border-t border-[#dfe6df]">
              <th scope="row" className="p-4 align-top">{row[0]}</th>
              {row.slice(1).map((cell, index) => <td key={index} className="p-4 align-top">{cell}</td>)}
            </tr>
          ))}
        </tbody>
        {totalRow && (
          <tfoot className="border-t border-[#CDEECD] bg-[#EEF8EE]">
            <tr>
              <th scope="row" className="p-4">{totalRow[0]}</th>
              {totalRow.slice(1).map((cell, index) => <td key={index} className="p-4">{cell}</td>)}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
