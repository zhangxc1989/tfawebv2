/** 判断路径是否为视频文件 */
export function isVideoSrc(src?: string): boolean {
  return /\.(mp4|webm|mov)(\?|#|$)/i.test(src || '')
}

/**
 * 通用媒体组件：根据文件扩展名自动渲染 <img> 或 <video>。
 * 视频以自动播放、静音、循环、内联模式渲染，适合作为背景视频（Skyla 风格）。
 */
export default function Media({
  src,
  alt = '',
  className,
}: {
  src?: string
  alt?: string
  className?: string
}) {
  if (isVideoSrc(src)) {
    return (
      <video
        src={src}
        className={className}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
      />
    )
  }
  return <img src={src} alt={alt} className={className} />
}
