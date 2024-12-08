'use client';

import Editor from '@monaco-editor/react';
import LanguageSelector from "./LanguageSelector";
import { useRef, useState } from "react";
import * as monaco from 'monaco-editor';
import Output from './output';

const CodeEditor: React.FC = () => {
    const editorRef = useRef<{ getValue: () => string } | null>(null); // Ref for the editor instance
    const [value, setValue] = useState<string>(""); // Code editor value
    const [language, setLanguage] = useState<string>("python"); // Current language

    const onMount = (editor: monaco.editor.IStandaloneCodeEditor) => {
        editorRef.current = editor;
    };

    
    return (
        <>
            <div>
                <LanguageSelector language={language} onselect={setLanguage} />
            </div>
            <div className='flex flex-auto space-x-4'>
                <div className='mt-6' style={{ width: "100%" }}>
                    <Editor
                        options={{
                            minimap: {
                                enabled: false,
                            },
                        }}
                        height="75vh"
                        theme="vs-dark"
                        language={language}
                        defaultValue='print("Hello World")'
                        onMount={onMount}
                        value={value}
                        onChange={(val) => setValue(val || "")} // Handle null value gracefully
                    />
                </div>
                <div style={{ width: "50%" }} className='mb-2'>
                    <Output language={language} editorRef={editorRef} />

                </div>
            </div>
        </>
    );
}
export default CodeEditor;