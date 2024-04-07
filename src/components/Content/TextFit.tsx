import React, { useEffect, useState, useRef, useCallback } from 'react';

type Props = {
  text: string
  maxSize?: number
  minSize?: number
  fontStepSize?: number
  containerWidthMargin?: number
  initialHidden?: boolean
}

const TextFit = ({ 
  text, 
  maxSize = 100, 
  minSize = 1, 
  fontStepSize = .1, 
  containerWidthMargin = 1,
  initialHidden = true
}: Props) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const textContainerRef = useRef<HTMLDivElement>(null)
  const [isHidden, setIsHidden] = useState<boolean>(initialHidden)

  const getCurrentFontSize = useCallback((): number => {
    if (textContainerRef.current) {
      return parseFloat(window.getComputedStyle(textContainerRef.current).fontSize);
    }
    return 0
  }, [])

  const decreaseFontSize = useCallback((): void => {
    if (textContainerRef.current) {
      textContainerRef.current.style.fontSize = (getCurrentFontSize() - fontStepSize) + 'px';
    }
  }, [])
  
  const increaseFontSize = useCallback((): void => {
    if (textContainerRef.current) {
      textContainerRef.current.style.fontSize = (getCurrentFontSize() + fontStepSize) + 'px';
    }
  }, [])

  const getContainerWidth = useCallback((): number => {
    if (containerRef.current) {
      return containerRef.current.offsetWidth - containerWidthMargin
    }
    return 0
  }, [])

  const getTextWidth = useCallback((): number => {
    if (textContainerRef.current) {
      return textContainerRef.current.offsetWidth
    }
    return 0
  }, [])

  const getDiff = useCallback((): number => {
    return getContainerWidth() - getTextWidth()
  }, [])
  
  const adjustFontSize = useCallback(() => {
    if (containerRef.current && textContainerRef.current) {
      const diff = getDiff()
      if (diff > 0) {
        while (getDiff() > 0 && getCurrentFontSize() < maxSize) {
          increaseFontSize()
        }
      } else if (diff < 0) {
        while (getDiff() < 0 && getCurrentFontSize() > minSize) {
          decreaseFontSize()
        }
      }
      setIsHidden(false)
    }
  }, [])

  useEffect(() => {
    adjustFontSize()
    window.addEventListener('resize', adjustFontSize)
    return () => window.removeEventListener('resize', adjustFontSize)
  }, [text])

  return (
    <>
      <div className={`${isHidden ? 'opacity-0' : ''} transition-all w-full overflows-hidden`} ref={containerRef}>
        <span className='whitespace-nowrap box-content' ref={textContainerRef}>
          {text}
        </span>
      </div>
    </>
  )
}

export default TextFit