type Props = {
  open: boolean
  className?: string
}

const PlusMinusIcon = ({ open, ...props }: Props) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 160 160"
      {...props}
    >
      <rect className={`transition-transform duration-300 origin-center ${open ? 'rotate-90' : 'rotate-0'}`} x="70" width="20" height="160" fill="currentFill" />
      <rect className="transition-transform duration-300" y="70" width="160" height="20" fill="currentFill" />
    </svg>
  )
}
export default PlusMinusIcon
