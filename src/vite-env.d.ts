/// <reference types="vite/client" />

declare module 'virtual:public-assets' {
  /** public/ 目录下全部内置媒体文件（img/*、video/* 等），由 Vite 插件 publicAssets 在构建/开发时生成 */
  export const PUBLIC_ASSETS: string[]
}
