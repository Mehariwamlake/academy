"use client";

import { useCodeEditorStore } from "@/features/workspace/db/local/useCodeEditorStore";
import { AlertCircleIcon, AlertTriangle, BookIcon, CheckCircle, Clock, Copy, LightbulbIcon, Terminal } from "lucide-react";
import { useState } from "react";
import RunningCodeSkeleton from "./RunningCodeSkeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CODE_QUESTIONS } from "../db/local";
import { ScrollArea } from "@/components/ui/scroll-area";

function OutputPanel() {
  const { codeQuestion, } = useCodeEditorStore();
  const CurrentQuestionObj = CODE_QUESTIONS[codeQuestion] || { label: "" };
  const { output, error, isRunning } = useCodeEditorStore();
  const [isCopied, setIsCopied] = useState(false);

  const hasContent = error || output;

  const handleCopy = async () => {
    if (!hasContent) return;
    await navigator.clipboard.writeText(error || output);
    setIsCopied(true);

    setTimeout(() => setIsCopied(false), 2000);
  };

  return (



    <div className="relative bg-[#181825] rounded-xl p-4 ring-1 ring-gray-800/50">
      {/* QUESTION SECTION */}

      <Tabs defaultValue="output">
        <TabsList>
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="output">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-6 h-6 rounded-lg bg-[#1e1e2e] ring-1 ring-gray-800/50">

                <Terminal className="w-4 h-4 text-blue-400" />
              </div>
              <span className="text-sm font-medium text-gray-300">Output</span>
            </div>
          </TabsTrigger>

        </TabsList>
        <div className="flex items-end justify-between mb-3">


          {hasContent && (
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-gray-400 hover:text-gray-300 bg-[#1e1e2e] rounded-lg ring-1 ring-gray-800/50 hover:ring-gray-700/50 transition-all"
            >
              {isCopied ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          )}
        </div>
        <ScrollArea className="h-[600px] w-full rounded-md border">
          <TabsContent value="output" className="flex flex-col gap-2">
            {/* Header */}


            {/* Output Area */}
            <div className="relative">
              <div
                className="relative bg-[#1e1e2e]/50 backdrop-blur-sm border border-[#313244] rounded-xl p-4 h-[600px] overflow-auto font-mono text-sm"
              >
                {isRunning ? (
                  <RunningCodeSkeleton />
                ) : error ? (
                  <div className="flex items-start gap-3 text-red-400">
                    <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-1" />
                    <div className="space-y-1">
                      <div className="font-medium">Execution Error</div>
                      <pre className="whitespace-pre-wrap text-red-400/80">{error}</pre>
                    </div>
                  </div>
                ) : output ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 mb-3">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-medium">Execution Successful</span>
                    </div>
                    <pre className="whitespace-pre-wrap text-gray-300">{output}</pre>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-gray-500">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-800/50 ring-1 ring-gray-700/50 mb-4">
                      <Clock className="w-6 h-6" />
                    </div>
                    <p className="text-center">Run your code to see the output here...</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>


          <TabsContent value="description" className="flex flex-col gap-2">

            {/* PROBLEM Title. */}
            <Card>
              <CardHeader className="flex flex-row items-center gap-2">
                {"title" in CurrentQuestionObj && (
                  <CardTitle>{CurrentQuestionObj.title}</CardTitle>
                )}
              </CardHeader>
            </Card>


            {/* PROBLEM DESC. */}
            <Card>
              <CardHeader className="flex flex-row items-center gap-2">
                <BookIcon className="h-5 w-5 text-primary/80" />
                <CardTitle>Problem Description</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed">
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  {"description" in CurrentQuestionObj && (
                    <p className="whitespace-pre-line">{CurrentQuestionObj.description}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* PROBLEM EXAMPLES */}
            <Card>
              <CardHeader className="flex flex-row items-center gap-2">
                <LightbulbIcon className="h-5 w-5 text-yellow-500" />
                <CardTitle>Examples</CardTitle>
              </CardHeader>
              <CardContent>

                <div className="p-4 space-y-4">
                  {"examples" in CurrentQuestionObj && CurrentQuestionObj.examples.map((example, index) => (
                    <div key={index} className="space-y-2">
                      <p className="font-medium text-sm">Example {index + 1}:</p>

                      <pre className="bg-muted/50 p-3 rounded-lg text-sm font-mono">
                        <div>Input: {example.input}</div>
                        <div>Output: {example.output}</div>
                        {example.explanation && (
                          <CardContent>
                            <p className="whitespace-pre-line break-words text-sm text-gray-300">
                              Explanation: {example.explanation}
                            </p>
                          </CardContent>
                        )}
                      </pre>

                    </div>
                  ))}
                </div>


              </CardContent>
            </Card>

            {/* CONSTRAINTS */}
            {"constraints" in CurrentQuestionObj && CurrentQuestionObj.constraints && (
              <Card>
                <CardHeader className="flex flex-row items-center gap-2">
                  <AlertCircleIcon className="h-5 w-5 text-blue-500" />
                  <CardTitle>Constraints</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-1.5 text-sm marker:text-muted-foreground">
                    {CurrentQuestionObj.constraints.map((constraint, index) => (
                      <li key={index} className="text-muted-foreground">
                        {constraint}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </ScrollArea>
      </Tabs>


    </div>


  );
}

export default OutputPanel;
