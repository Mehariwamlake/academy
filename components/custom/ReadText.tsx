"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import "react-quill/dist/quill.bubble.css";
import styles from "./ReadText.module.css";

const ReadText = ({ value }: { value: string }) => {
  const ReactQuill = useMemo(
    () => dynamic(() => import("react-quill"), { ssr: false }),
    []
  );

  return (
    <div className={styles.container}>
      <ReactQuill theme="bubble" value={value} readOnly />
    </div>
  );
};

export default ReadText;
