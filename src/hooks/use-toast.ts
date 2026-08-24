"use client";

export function useToast() {
  return {
    toast: (props: any) => {
      // Dummy implementation just alerts the user to keep things working
      if (typeof window !== "undefined") {
        alert(`${props.title || ''}\n${props.description || ''}`);
      }
    }
  };
}
