const tx = 'translateX';
const ty = 'translateY';
const hue = 'hue-rotate';
const s = 'scale';

const blue = '(110deg)';

const low = '(0%)';
const mid = '(-50%)';
const high = '(-100%)';

//const dmg = `${hue}${red}`;
const dmg =
  'brightness(0) saturate(100%) invert(15%) sepia(95%) saturate(7132%) hue-rotate(4deg) brightness(96%) contrast(114%)';
export const damage = [
  {
    filter: dmg,
    transform: `${tx}${mid} ${ty}${mid} ${s}(1)`,
  },
  {
    filter: dmg,
    transform: `${tx}${mid} ${ty}${high} ${s}(.7)`,
  },
  {
    filter: dmg,
    transform: `${tx}${mid} ${ty}${mid} ${s}(1)`,
  },
];

export const tackle = [
  {
    filter: `${hue}${blue}`,
    transform: `${tx}${mid} ${ty}${low} ${s}(1)`,
  },
  {
    filter: `${hue}${blue}`,
    transform: `${tx}${mid} ${ty}${mid} ${s}(1.5)`,
  },
  {
    filter: `${hue}${blue}`,
    transform: `${tx}${mid} ${ty}${mid} ${s}(1.5)`,
  },
  {
    filter: `${hue}${blue}`,
    transform: `${tx}${mid} ${ty}${mid} ${s}(1.5)`,
  },
  {
    filter: `${hue}${blue}`,
    transform: `${tx}${mid} ${ty}${low} ${s}(1)`,
  },
];

export const shake = [
  { transform: 'scale(2) translateX(-20%) translateY(20%)' },
  { transform: 'scale(2) translateX(-20%) translateY(10%)' },
  { transform: 'scale(2) translateX(-20%) translateY(0%)' },
  { transform: 'scale(2) translateX(-20%) translateY(10%)' },
  { transform: 'scale(2) translateX(-20%) translateY(20%)' },
];

export const quickTiming = { duration: 200, iterations: 1 };
export const slowTiming = { duration: 300, iterations: 2 };

const battleChar = {
  golf: '🏌🏻',
  slick: '🚶🏻',
  base: '🚶🏻',
};
