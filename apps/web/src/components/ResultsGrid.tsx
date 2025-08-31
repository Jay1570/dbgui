export default function ResultsGrid({
    rows,
    cols,
}: {
    rows: any[];
    cols: string[];
}) {
    return (
        <div>
            <table>
                <thead>
                    <tr>
                        {cols.map((c) => (
                            <th key={c}>{c}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((r, i) => (
                        <tr key={i}>
                            {cols.map((c) => (
                                <td key={c + i}>
                                    {String((r as any)[c] ?? "")}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
