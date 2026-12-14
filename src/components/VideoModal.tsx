import { useEffect } from 'react'
import { createPortal } from 'react-dom'

/**
 * 视频弹窗播放器（点击观看 / 点击起飞）
 * 全屏深色遮罩 + 居中视频，支持播放控制、Esc / 点击遮罩关闭
 */
export default function VideoModal({ src, onClose }: { src: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 lg:p-10"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="关闭"
        onClick={onClose}
        className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center border border-white/25 text-[22px] leading-none text-white/80 transition hover:bg-white hover:text-black"
      >
        ×
      </button>
      <video
        src={src}
        controls
        autoPlay
        playsInline
        className="max-h-[86vh] w-full max-w-[1100px] border border-white/15 bg-black object-contain"
        onClick={(e) => e.stopPropagation()}
      />
    </div>,
    document.body,
  )
}
