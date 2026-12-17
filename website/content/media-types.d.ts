// Types for imported media. Images come from Next (StaticImageData). Videos are
// imported as URLs (turbopack rule `type: "asset"` in platform/next.config.ts).
/// <reference types="next/image-types/global" />

declare module "*.mp4" {
  const url: string;
  export default url;
}
declare module "*.webm" {
  const url: string;
  export default url;
}
