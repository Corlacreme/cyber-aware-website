import Image from "next/image"
import Link from "next/link"

interface LogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
  showText?: boolean
  variant?: "default" | "light"
}

export default function Logo({ className = "", size = "md", showText = true, variant = "default" }: LogoProps) {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  }

  const textSizeClasses = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
  }

  const invertClass = variant === "light" ? "invert" : ""

  return (
    <Link href="/" className={`flex items-center space-x-3 ${className}`}>
      <Image
        src="/images/company/cyberaware-logo.png"
        alt="Cyber Aware Group Logo"
        width={size === "sm" ? 24 : size === "md" ? 32 : 48}
        height={size === "sm" ? 24 : size === "md" ? 32 : 48}
        className={`${sizeClasses[size]} ${invertClass}`}
        priority
      />
      {showText && <span className={`${textSizeClasses[size]} font-bold text-purple-600`}>Cyber Aware Group</span>}
    </Link>
  )
}
