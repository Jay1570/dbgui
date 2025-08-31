import { useState } from "react";
import Editor from "./components/Editor";
import ResultsGrid from "./components/ResultsGrid";
import axios from "axios";

export default function App() {
    const [rows, setRows] = useState<any[]>([]);
    const [cols, setCols] = useState<string[]>([]);

    const run = async (sql: string) => {
        const connection = { engine: "sqlite", filePath: ":memory:" }; // demo
        try {
            const res = await axios.post("http://localhost:4000/api/query", {
                connection,
                sql,
            });
            const data = res.data;
            if (Array.isArray(data)) {
                setRows(data);
                setCols(data[0] ? Object.keys(data[0]) : []);
            } else if (data.rows) {
                setRows(data.rows);
                setCols(data.fields || []);
            } else {
                setRows([]);
                setCols([]);
            }
        } catch (err: any) {
            alert(err.message || "Query failed");
        }
    };

    return (
        <div className="app grid grid-cols-1 gap-4 p-4">
            <h1 className="text-xl font-bold">WebDB — Starter</h1>
            <Editor onRun={run} />
            <ResultsGrid rows={rows} cols={cols} />
        </div>
    );
}
