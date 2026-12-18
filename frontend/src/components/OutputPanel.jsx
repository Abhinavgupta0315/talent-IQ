import { Terminal } from "lucide-react";

function OutputPanel({ output }) {
  return (
    <div className="h-full bg-base-100 flex flex-col border-t border-base-300">
      <div className="px-4 py-2 bg-base-200 border-b border-base-300 text-sm font-semibold flex items-center justify-between">
        <span className="flex items-center gap-2">
          <Terminal className="size-4 text-primary" />
          Output
        </span>
        {output && (
          <span
            className={`badge badge-sm ${
              output.success ? "badge-success" : "badge-error"
            }`}
          >
            {output.success ? "Success" : "Error"}
          </span>
        )}
      </div>

      <div className="flex-1 overflow-auto p-4">
        {output === null ? (
          <p className="text-base-content/50 text-sm">
            Click &quot;Run Code&quot; to see the output here...
          </p>
        ) : output.success ? (
          <pre className="text-sm font-mono text-success whitespace-pre-wrap">
            {output.output}
          </pre>
        ) : (
          <div>
            {output.output && (
              <pre className="text-sm font-mono text-base-content whitespace-pre-wrap mb-2">
                {output.output}
              </pre>
            )}
            <pre className="text-sm font-mono text-error whitespace-pre-wrap">
              {output.error}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default OutputPanel;