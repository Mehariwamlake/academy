"use client";
import LanguageSelector from '@/app/(learning)/learning/workspaces/_components/LanguageSelector';
import RunButton from '@/app/(learning)/learning/workspaces/_components/RunButton';
import ThemeSelector from '@/app/(learning)/learning/workspaces/_components/ThemeSelector';
import WorkSpacePage from '@/app/(learning)/learning/workspaces/page';
import clsx from 'clsx';
import React, { useState } from 'react'
import { Terminal } from "lucide-react";
function CodeEditorBounce() {
    const [showEditor, setShowEditor] = useState(false);
    return (
        <div>
            <Terminal
                size={64}
                onClick={() => setShowEditor(!showEditor)}
                className={clsx(
                    "fixed right-10 bottom-[calc(2rem)] hover:cursor-pointer hover:text-green-400",
                    {
                        'animate-bounce': !showEditor
                    },
                )}
            />
            {showEditor && (
                <div className="fixed right-14 bottom-[calc(4rem+2rem)] hover:cursor-pointer p-5  h-5/6 w-full  z-50">
                    <div className="">
                        {/* CHAT HEADER  */}
                        <div className='mb-10' >
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-3">
                                    <ThemeSelector />
                                    <LanguageSelector hasAccess={false} />
                                </div>

                               

                               
                                    <RunButton />
                                

                                
                            </div>
                            <WorkSpacePage />
                        </div>



                    </div>




                </div>
            )}
        </div>
    )
}

export default CodeEditorBounce