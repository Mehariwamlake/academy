'use client';

import Editor from '@monaco-editor/react';
import LanguageSelector from "./LanguageSelector";
import { useRef, useState, useEffect } from "react";
import * as monaco from 'monaco-editor';
import Output from './output';
import { Splitter, SplitterPanel } from 'primereact/splitter'; // Import PrimeReact Splitter components

const CodeEditor: React.FC = () => {
    const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null); // Ref for the editor instance
    const [value, setValue] = useState<string>(""); // Code editor value
    const [language, setLanguage] = useState<string>("python"); // Current language

    const onMount = (editor: monaco.editor.IStandaloneCodeEditor) => {
        editorRef.current = editor;
    };

    // Resize the Monaco Editor when the Splitter is resized
    useEffect(() => {
        const handleResize = () => {
            if (editorRef.current) {
                editorRef.current.layout(); // Correctly call layout method on the editor instance
            }
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <div className="container mx-auto p-4">
            <div className="flex flex-col md:flex-row gap-4">
                {/* Language Selector */}


                {/* Code Editor and Output */}
                <div className="w-full ">
                    {/* PrimeReact Splitter */}
                    <Splitter
                        style={{ height: '75vh' }} // Define the height of the splitter container
                        gutterSize={10} // Size of the gutter (resize handle)
                        className="p-splitter"
                    >
                        {/* Code Editor Panel */}
                        <SplitterPanel className="flex align-items-center justify-content-center bg-[#F2F0EF] dark:bg-gray-900" size={75}>
                            <div className="w-full md:w-11/12 bg-[#F2F0EF] dark:bg-gray-900">
                                <div className="mb-4 md:mb-0">
                                    <LanguageSelector language={language} onselect={setLanguage} />
                                </div>
                                <Editor
                                    options={{
                                        minimap: { enabled: false },
                                        fontSize: 14,
                                        padding: { top: 10, bottom: 10 },
                                        wordWrap: "on",
                                        lineNumbers: "on",
                                    }}
                                    height="500px"
                                    theme="vs-dark"
                                    language={language}
                                    defaultValue='print("Hello World")'
                                    onMount={onMount}
                                    value={value}
                                    onChange={(val) => setValue(val || "")} // Handle null value gracefully
                                />
                            </div>
                        </SplitterPanel>

                        {/* Output Panel */}
                        <SplitterPanel className="flex align-items-center justify-content-center bg-[#F2F0EF] dark:bg-gray-900" size={25}>
                            <div className="w-full bg-[#F2F0EF] dark:bg-gray-900">
                                <Output language={language} editorRef={editorRef} />
                            </div>
                        </SplitterPanel>
                    </Splitter>
                </div>
            </div>
        </div>
    );
};

export default CodeEditor;
