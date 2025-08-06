import logoImagePath from "@assets/E51F9581-4C97-4E06-9DD5-7BDD516082FD_1754443395838.png";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Logo({ size = "md", className = "" }: LogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10", 
    lg: "w-12 h-12"
  };

  return (
    <div className={`${sizeClasses[size]} rounded-full overflow-hidden bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center ${className}`}>
      <img 
        src={logoImagePath} 
        alt="Phronesis AI" 
        className="w-full h-full object-cover rounded-full"
      />
    </div>
  );
}