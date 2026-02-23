import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const getAllReplies = (comments, parentId) => {
    let result = [];
    comments.forEach((comment) => {
      if (comment.parentId === parentId) {
        result.push(comment);

        result = result.concat(
          getAllReplies(comments, comment._id)
        )
      }
    })
    return result;
  }
