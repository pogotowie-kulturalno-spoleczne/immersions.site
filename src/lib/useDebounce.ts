import { useEffect, useRef } from 'react';
export const useDebounce = (callback: Function, delay: number) => {
  const timeoutRef = useRef<null|NodeJS.Timeout>(null);
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  const clear = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }
  const debouncedCallback = (...args: any) => {
    clear()
    timeoutRef.current = setTimeout(() => {
      callback(...args)
    }, delay)
  }
  return { debouncedCallback, clear }
}