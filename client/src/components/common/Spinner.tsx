interface SpinnerProps {
  size?: number
  color?: string
}

export const Spinner = ({ size = 24, color = 'white' }: SpinnerProps) => {
  return (
    <svg
      className="animate-spin shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      width={size}
      height={size}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="31.415, 31.415"
        transform="rotate(-90 12 12)"
      />
    </svg>
  )
}
