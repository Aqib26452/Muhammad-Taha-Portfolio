// Dummy image. Asli tasveer ke liye: <img src="/photo.jpg" alt="..." className={className} />
export default function Img({ label, className = "" }) {
  return <div className={`flex items-center justify-center bg-neutral-300 text-center text-xs text-neutral-600 ${className}`} role="img" aria-label={label}>{label}</div>;
}
