import Image from "next/image";

export default function ShapeImagePanel({ src, alt, priority = false }) {
  return (
    <div className="shape-image-panel relative w-full max-w-[420px] mx-auto overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="(min-width: 1024px) 420px, 100vw"
      />
    </div>
  );
}