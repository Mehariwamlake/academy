
import { Id } from "../convex/_generated/dataModel";
import {  useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { Star } from "lucide-react";


function StarButton({ snippetId, userId }: { snippetId: Id<"snippets">, userId: string }) {
  

  const isStarred = useQuery(api.snippets.isSnippetStarred, { snippetId, userId });
  const starCount = useQuery(api.snippets.getSnippetStarCount, { snippetId, });
 

  

  return (
    <button
      className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-lg 
    transition-all duration-200 ${
      isStarred
        ? "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20"
        : "bg-gray-500/10 text-gray-400 hover:bg-gray-500/20"
    }`}
     
    >
      <Star
        className={`w-4 h-4 ${isStarred ? "fill-yellow-500" : "fill-none group-hover:fill-gray-400"}`}
      />
      <span className={`text-xs font-medium ${isStarred ? "text-yellow-500" : "text-gray-400"}`}>
        {starCount}
      </span>
    </button>
  );
}

export default StarButton;
