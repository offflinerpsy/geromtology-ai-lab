// ASSETS can omit Content-Length inside the Worker. File sizes are checked
// against the shipped media and the three Worker routes on every build.
export const videoSizes = new Map([
  ['/media/grip/sunday-jam.mp4', 23357440],
  ['/media/grip/sunday-jam-mobile.mp4', 8306999],
  ['/media/grip/squeeze-and-turn.mp4', 637281],
]);

// Browsers use single byte ranges for seeking. Ignore unsupported multipart
// requests (return the original 200) and distinguish an unreachable start (416).
export function videoRange(header: string | null, size: number) {
  const match = header?.match(/^bytes=(\d*)-(\d*)$/i);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Number(match[2]) : size - 1;
  if (start >= size) return 'unsatisfiable';
  if (end < start) return null;
  return { start, end: Math.min(end, size - 1) };
}

// Discard whole chunks until the requested start and stop at the last byte.
// Never buffer the entire movie in the Worker.
export function videoSlice(start: number, end: number) {
  let offset = 0;
  return new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      const next = offset + chunk.length;
      if (next > start) {
        controller.enqueue(chunk.subarray(Math.max(0, start - offset), end + 1 - offset));
      }
      offset = next;
      if (offset > end) controller.terminate();
    },
  });
}
