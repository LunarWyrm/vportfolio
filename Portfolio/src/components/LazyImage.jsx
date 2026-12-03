import { useEffect, useRef, useState } from 'react';

export default function LazyImage({ src, alt, className, width, height, ...props }) {
  const imageRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const imageClasses = [
    className,
    width && height && width / height >= 1.2 ? 'artwork-wide' : '',
  ].filter(Boolean).join(' ');
  const imageSrc = src.startsWith('/')
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(image);
    return () => observer.disconnect();
  }, []);

  return (
    <img
      {...props}
      ref={imageRef}
      src={shouldLoad ? imageSrc : undefined}
      alt={alt}
      className={imageClasses || undefined}
      width={width}
      height={height}
      loading={shouldLoad ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
