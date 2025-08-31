import { useRef } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { sql } from "@codemirror/lang-sql";

export default function Editor({ onRun }: { onRun: (sql: string) => void }) {
    const ref = useRef<string>("SELECT 1 AS demo;");

    return (
        <div style={{ height: 300 }}>
            <CodeMirror
                value={ref.current}
                height="100%"
                extensions={[sql()]}
                onChange={(value) => {
                    ref.current = value;
                }}
            />
            <div style={{ marginTop: 8 }}>
                <button onClick={() => onRun(ref.current || "")}>Run ▶</button>
            </div>
        </div>
    );
}
