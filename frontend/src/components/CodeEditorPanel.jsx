import Editor from "@monaco-editor/react";
import { Loader2, Play, RotateCcw } from "lucide-react";
import { LANGUAGE_CONFIG } from "../data/problems";

function CodeEditorPanel({
  selectedLanguage,
  code,
  isRunning,
  onLanguageChange,
  onCodeChange,
  onRunCode,
  onResetCode,
}) {
  return (
    <div className="h-full bg-base-300 flex flex-col">
      {/* TOOLBAR */}
      <div className="flex items-center justify-between px-4 py-3 bg-base-100 border-b border-base-300">
        <div className="flex items-center gap-3">
          <select
            className="select select-sm select-bordered bg-base-200"
            value={selectedLanguage}
            onChange={onLanguageChange}
          >
            {Object.entries(LANGUAGE_CONFIG).map(([key, lang]) => (
              <option key={key} value={key}>
                {lang.name}
              </option>
            ))}
          </select>

          {onResetCode && (
            <button
              className="btn btn-ghost btn-sm gap-1"
              onClick={onResetCode}
              title="Reset to starter code"
            >
              <RotateCcw className="size-4" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
        </div>

        <button
          className="btn btn-primary btn-sm gap-2"
          disabled={isRunning}
          onClick={onRunCode}
        >
          {isRunning ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Running...
            </>
          ) : (
            <>
              <Play className="size-4" />
              Run Code
            </>
          )}
        </button>
      </div>

      {/* MONACO EDITOR */}
      <div className="flex-1 min-h-0">
        <Editor
          height="100%"
          language={LANGUAGE_CONFIG[selectedLanguage].monacoLang}
          value={code}
          onChange={onCodeChange}
          theme="vs-dark"
          options={{
            fontSize: 15,
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            automaticLayout: true,
            minimap: { enabled: false },
          }}
        />
      </div>
    </div>
  );
}

export default CodeEditorPanel;