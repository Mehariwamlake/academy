import React, { useState } from "react";
import { executeCode } from "./api";

interface OutputProps {
  editorRef: React.RefObject<{ getValue: () => string }>;
  language: string;
}

const Output: React.FC<OutputProps> = ({ editorRef, language }) => {
  const [output, setOutput] = useState<string[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  const runCode = async () => {
    const sourceCode = editorRef.current?.getValue();
    if (!sourceCode) return;

    setIsLoading(true);
    setIsError(false); // Reset error state before starting
    try {
      const { run: result } = await executeCode(language, sourceCode);

      // Set output and handle errors if any
      setOutput(result.output ? result.output.split("\n") : ["No output"]);
      setIsError(!!result.stderr);
    } catch {
      // Handle any errors from executeCode
      setOutput(["An error occurred while running the code."]);
      setIsError(true);
    } finally {
      setIsLoading(false); // Ensure loading state is reset
    }
  };

  return (
    <div>
      <p style={{ marginBottom: "8px", fontSize: "18px" }}>Output</p>
      <button
        onClick={runCode}
        disabled={isLoading}
        style={{
          marginBottom: "16px",
          padding: "8px 16px",
          backgroundColor: "#00d38d",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: isLoading ? "not-allowed" : "pointer",
        }}
      >
        {isLoading ? "Running..." : "Run Code"}
      </button>
      <div
        style={{
          height: "55vh",
          padding: "8px",
          color: isError ? "red" : "black",
          border: `1px solid ${isError ? "red" : "#333"}`,
          borderRadius: "4px",
          overflowY: "auto",
          whiteSpace: "pre-wrap",
          backgroundColor: "#f9f9f9",
        }}
      >
        {output
          ? output.map((line, i) => (
              <p key={i} style={{ margin: "4px 0" }}>
                {line}
              </p>
            ))
          : 'Click "Run Code" to see the output here'}
      </div>
    </div>
  );
};

export default Output;
