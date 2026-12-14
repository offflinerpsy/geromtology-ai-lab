import { interpolate as interpolateShapes } from 'flubber/index.js';

const tokenPattern = /[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g;
type PathToken = string | number;

function tokenize(path: string): PathToken[] {
  return (path.match(tokenPattern) ?? []).map(token => /^[a-zA-Z]$/.test(token) ? token : Number(token));
}

function commands(tokens: PathToken[]) {
  return tokens.filter((token): token is string => typeof token === 'string').join('');
}

/** Matching command structures retain their exact commands; flubber covers incompatible shapes. */
export function createPathMorph(from: string, to: string) {
  const source = tokenize(from), target = tokenize(to);
  if (source.length === target.length && commands(source) === commands(target)) {
    return (progress: number) => source.map((token, index) => {
      if (typeof token === 'string') return token;
      const value = token + ((target[index] as number) - token) * progress;
      return String(Number(value.toFixed(6)));
    }).join(' ');
  }
  return interpolateShapes(from, to);
}
