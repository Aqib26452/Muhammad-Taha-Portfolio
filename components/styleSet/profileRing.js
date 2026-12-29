import Image from "next/image";

export default function ProfileRing() {
  return (
    <div className="aspect-square w-4/5 max-w-100">
      <div className="relative size-full rounded-full p-1.5">
        {/* Ghoomne wali line */}
        <div className="absolute inset-0 animate-spin rounded-full bg-conic from-transparent via-sky-400 to-white [animation-duration:3s]" />

        {/* Profile picture */}
        <Image
          src="/image/DP.jpeg"
          alt="Profile photo"
          width={300}
          height={300}
          priority
          className="relative size-full rounded-full object-cover"
        />
      </div>
    </div>
  );
}
