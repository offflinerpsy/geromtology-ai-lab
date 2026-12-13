declare module 'flubber/index.js' {
  export function interpolate(from: string, to: string): (progress: number) => string;
}
