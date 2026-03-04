export const Logo = ({ className }: { className?: string }) => {

  return(
    <>
    <img src="/electric_logo.png" alt="Trippy Logo" className={`h-9 w-9 object-scale-down bg-blue-600 rounded-xl ${className || ''}`} />
    </>
  )
  
} 