import Image from 'next/image';

export default function Media({ src, alt, className = '', priority = false, sizes = '100vw', width, height }) {
  if (width && height) {
    return <Image src={src} alt={alt} width={width} height={height} className={className} priority={priority} />;
  }

  return <Image src={src} alt={alt} fill sizes={sizes} className={className} priority={priority} />;
}
