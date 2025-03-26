import { LANGUAGE_CONFIG } from "@/features/workspace/db/local";
import { CodeEditorState } from "../../schema/types";
import { create } from "zustand";
import * as monaco from "monaco-editor";

const getInitialState = () => {
  // if we're on the server, return default values
  if (typeof window === "undefined") {
    return {
      userId: '',
      language: "python",
      fontSize: 16,
      theme: "vs-dark",
    
      codeQuestion: 'empty',
    };
  }

  // if we're on the client, return values from local storage bc localStorage is a browser API.
  const savedLanguage = localStorage.getItem("editor-language") || "python";
  const savedTheme = localStorage.getItem("editor-theme") || "vs-dark";
  const savedFontSize = localStorage.getItem("editor-font-size") || 16;
  const savedCodeQuestion = localStorage.getItem("editor-codeQuestion") || 'empty';

  return {
    language: savedLanguage,
    theme: savedTheme,
    fontSize: Number(savedFontSize),
    codeQuestion: savedCodeQuestion,
  };
};

export const useCodeEditorStore = create<CodeEditorState>((set, get) => {
  const initialState = getInitialState();

  return {
    ...initialState,
    output: "",
    isRunning: false,
    error: null,
    editor: null,
    executionResult: null,
    


    getCode: () => get().editor?.getValue() || "",

   

    setEditor: (editor: monaco.editor.IStandaloneCodeEditor | null) => {
      const savedCodeQuestions = localStorage.getItem(`editor-codeQuestions-${get().codeQuestion}`);
      if (savedCodeQuestions) {
        if (editor) {
          editor.setValue(savedCodeQuestions); // Safely call setValue
      }
    }
      set({ editor });
      const savedCode = localStorage.getItem(`editor-code-${get().language}`);
      if (savedCode) {
        if (editor) {
          editor.setValue(savedCode); // Safely call setValue
        }
      }
    
      set({ editor });
    },

    setTheme: (theme: string) => {
      localStorage.setItem("editor-theme", theme);
      set({ theme });
    },

    setFontSize: (fontSize: number) => {
      localStorage.setItem("editor-font-size", fontSize.toString());
      set({ fontSize });
    },

    
    setQuestions: (codeQuestion: string) => {
      // Save current language code before switching
      const currentCode = get().editor?.getValue();
      if (currentCode) {
        localStorage.setItem(`editor-codeQuestions-${get().codeQuestion}`, currentCode);
      }

      localStorage.setItem("editor-codeQuestions", codeQuestion);

      set({
        codeQuestion: codeQuestion,
       
      });
    },

    setLanguage: (language: string) => {
      // Save current language code before switching
      const currentCode = get().editor?.getValue();
      if (currentCode) {
        localStorage.setItem(`editor-code-${get().language}`, currentCode);
      }

      localStorage.setItem("editor-language", language);

      set({
        language,
        output: "",
        error: null,
      });
    },

    runCode: async () => {
      const { language, getCode } = get();
      const code = getCode();

      if (!code) {
        set({ error: "Please enter some code" });
        return;
      }

      set({ isRunning: true, error: null, output: "" });

      try {
        const languageConfig = LANGUAGE_CONFIG[language];
        if (!languageConfig) {
          set({ error: "Unsupported language" });
          return;
        }
        const runtime = languageConfig.pistonRuntime;
        const response = await fetch("https://emkc.org/api/v2/piston/execute", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            language: runtime.language,
            version: runtime.version,
            files: [{ content: code }],
          }),
        });

        const data = await response.json();

        console.log("data back from piston:", data);

        // handle API-level erros
        if (data.message) {
          set({ error: data.message, executionResult: { code, output: "", error: data.message } });
          return;
        }

        // handle compilation errors
        if (data.compile && data.compile.code !== 0) {
          const error = data.compile.stderr || data.compile.output;
          set({
            error,
            executionResult: {
              code,
              output: "",
              error,
            },
          });
          return;
        }

        if (data.run && data.run.code !== 0) {
          const error = data.run.stderr || data.run.output;
          set({
            error,
            executionResult: {
              code,
              output: "",
              error,
            },
          });
          return;
        }

        // if we get here, execution was successful
        const output = data.run.output;

        set({
          output: output.trim(),
          error: null,
          executionResult: {
            code,
            output: output.trim(),
            error: null,
          },
        });
      } catch (error) {
        console.log("Error running code:", error);
        set({
          error: "Error running code",
          executionResult: { code, output: "", error: "Error running code" },
        });
      } finally {
        set({ isRunning: false });
      }
    },
  };
});

export const getExecutionResult = () => useCodeEditorStore.getState().executionResult;
