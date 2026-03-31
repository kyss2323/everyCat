export enum CatBreed {
  KOREAN_SHORT_HAIR = 'KOREAN_SHORT_HAIR',
  MUNCHKIN = 'MUNCHKIN',
  RUSSIAN_BLUE = 'RUSSIAN_BLUE',
  SCOTTISH_FOLD = 'SCOTTISH_FOLD',
  PERSIAN = 'PERSIAN',
}

export enum Personality {
  ACTIVE = 'ACTIVE',
  LAZY = 'LAZY',
  PLAYFUL = 'PLAYFUL',
  CALM = 'CALM',
  CURIOUS = 'CURIOUS',
}

export enum CatAnimationState {
  IDLE = 'IDLE',
  WALK = 'WALK',
  SIT = 'SIT',
  SLEEP = 'SLEEP',
  EAT = 'EAT',
  PLAY = 'PLAY',
  YAWN = 'YAWN',
  GROOM = 'GROOM',
}

export interface CatStats {
  hunger: number;      // 0~100, 100이 배부름
  happiness: number;   // 0~100
  cleanliness: number; // 0~100
  health: number;      // 0~100
  fatigue: number;     // 0~100, 100이 피곤함
}

export interface CatAppearance {
  furColor: string;
  eyeColor: string;
  pattern: 'SOLID' | 'STRIPED' | 'SPOTTED' | 'BICOLOR';
}

export interface Cat {
  id: string;
  userId: string;
  name: string;
  breed: CatBreed;
  personality: Personality;
  appearance: CatAppearance;
  stats: CatStats;
  level: number;
  exp: number;
  birthDate: string;
  lastUpdatedAt: string;
}
