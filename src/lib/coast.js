// 海图共用的程序化海岸线：首页 3D 岛屿和分享图用同一套形状。
export const seeded = (seed) => () => {
  seed = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  seed ^= seed + Math.imul(seed ^ (seed >>> 7), 61 | seed);
  return ((seed ^ (seed >>> 14)) >>> 0) / 4294967296;
};

export const coast = (seed, angle) => {
  const random = seeded(seed);
  let value = 0;
  for (let i = 2; i < 8; i++) value += (Math.sin(angle * i + random() * 6.28) * (random() * 0.55 + 0.25)) / (i * 1.15);
  return value * 0.42;
};

export const LAND = ['#a9c46c', '#f7dc85', '#f4cf5e', '#efbf45', '#e8ab35', '#dd9329', '#cf7c22'];
