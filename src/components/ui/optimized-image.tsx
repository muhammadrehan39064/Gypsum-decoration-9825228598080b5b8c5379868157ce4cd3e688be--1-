import { getImageProps, type ImageProps } from 'next/image';

// Keep responsive image optimization without hydrating static photographs.
export default function OptimizedImage(options: ImageProps) {
  const { props } = getImageProps(options);
  // eslint-disable-next-line @next/next/no-img-element -- Props come from Next's image optimizer.
  return <img {...props} alt={options.alt} decoding={options.priority ? 'sync' : props.decoding}/>;
}
