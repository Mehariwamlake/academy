"use client"

import { Button } from "@/components/ui/button";
import { useConfettiStore } from "@/hooks/use-confetti-store";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FaCheck, FaX } from "react-icons/fa6";
import { toast } from "sonner";

interface CourseProgressButtonProps {
  sectionId: string;
  courseId: string;
  nextSectionId?: string;
  isCompleted?: boolean;
}

const CourseProgressButton = ({
  sectionId,
  courseId,
  nextSectionId,
  isCompleted,
}: CourseProgressButtonProps) => {
  const router = useRouter();
  const confetti = useConfettiStore();
  const [isLoading, setIsLoading] = useState(false)

  const onClick = async () => {
    
      setIsLoading(true)

      const promise = async () => {
        await axios.put(`/api/courses/${courseId}/sections/${sectionId}/progress`, {
          isCompleted: !isCompleted,
        })
      
        if(!isCompleted && !nextSectionId) {
          confetti.onOpen()
        }
      
        if(!isCompleted && nextSectionId) {
          router.push(`/courses/${courseId}/sections/${nextSectionId}`)
        }
      
        return 'Chapter updated successfully';
      };

      toast.promise(promise, {
        loading: 'Loading...',
        success: (data) => {
          setIsLoading(false);
          router.refresh();
          return data;
        },
        error: 'Something went wrong',
      });
    
     
  }

  return (
    <>
      {isCompleted ? (
        <Button onClick={onClick} disabled={isLoading} variant="destructive" className="flex gap-2 items-center">
          Mark as not completed <FaX />
        </Button>
      ) : (
        <Button onClick={onClick} disabled={isLoading} className="flex gap-2 items-center">
          Mark as completed <FaCheck />
        </Button>
      )}
    </>
  );
};

export default CourseProgressButton;
