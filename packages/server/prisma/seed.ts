import { PrismaClient, ItemType } from '@prisma/client';

const prisma = new PrismaClient();

const items = [
  // ── FOOD (10종) ──
  { name: '참치 캔', type: ItemType.FOOD, price: 10, description: '고양이가 좋아하는 참치 캔', effectHunger: 30, effectHappiness: 5 },
  { name: '건사료', type: ItemType.FOOD, price: 5, description: '기본 건사료 한 그릇', effectHunger: 20 },
  { name: '닭가슴살', type: ItemType.FOOD, price: 15, description: '삶은 닭가슴살 간식', effectHunger: 25, effectHappiness: 10 },
  { name: '츄르', type: ItemType.FOOD, price: 8, description: '고양이가 미치는 츄르', effectHunger: 10, effectHappiness: 20 },
  { name: '연어 회', type: ItemType.FOOD, price: 25, description: '신선한 연어 한 점', effectHunger: 35, effectHappiness: 15, effectHealth: 5 },
  { name: '우유', type: ItemType.FOOD, price: 7, description: '따뜻한 고양이 전용 우유', effectHunger: 15, effectHappiness: 5 },
  { name: '새우', type: ItemType.FOOD, price: 20, description: '탱글한 새우 간식', effectHunger: 20, effectHappiness: 15 },
  { name: '고급 캔', type: ItemType.FOOD, price: 30, description: '프리미엄 습식 사료', effectHunger: 40, effectHappiness: 10, effectHealth: 10 },
  { name: '동결건조 간식', type: ItemType.FOOD, price: 12, description: '바삭한 동결건조 닭고기', effectHunger: 15, effectHappiness: 10 },
  { name: '생일 케이크', type: ItemType.FOOD, price: 50, description: '특별한 날을 위한 고양이 케이크', effectHunger: 30, effectHappiness: 30, effectHealth: 10 },

  // ── TOY (10종) ──
  { name: '낚싯대 장난감', type: ItemType.TOY, price: 15, description: '깃털이 달린 낚싯대', effectHappiness: 25, effectFatigue: 15 },
  { name: '레이저 포인터', type: ItemType.TOY, price: 20, description: '빨간 점을 쫓아라!', effectHappiness: 30, effectFatigue: 20 },
  { name: '털실 공', type: ItemType.TOY, price: 8, description: '데굴데굴 굴러가는 털실', effectHappiness: 15, effectFatigue: 10 },
  { name: '쥐 인형', type: ItemType.TOY, price: 10, description: '삑삑 소리나는 쥐 인형', effectHappiness: 20, effectFatigue: 10 },
  { name: '터널', type: ItemType.TOY, price: 25, description: '숨숨 놀이용 터널', effectHappiness: 20, effectFatigue: 15 },
  { name: '캣닢 쿠션', type: ItemType.TOY, price: 18, description: '캣닢이 들어있는 쿠션', effectHappiness: 25, effectFatigue: -10 },
  { name: '자동 장난감', type: ItemType.TOY, price: 35, description: '불규칙하게 움직이는 장난감', effectHappiness: 30, effectFatigue: 20 },
  { name: '박스', type: ItemType.TOY, price: 3, description: '고양이가 사랑하는 빈 박스', effectHappiness: 20, effectFatigue: -5 },
  { name: '스크래처 볼', type: ItemType.TOY, price: 12, description: '안에 공이 들어있는 스크래처', effectHappiness: 15, effectFatigue: 10 },
  { name: '비눗방울 기계', type: ItemType.TOY, price: 40, description: '비눗방울을 잡아라!', effectHappiness: 35, effectFatigue: 15 },

  // ── FURNITURE (8종) ──
  { name: '캣타워 (소)', type: ItemType.FURNITURE, price: 50, description: '2단 소형 캣타워' },
  { name: '캣타워 (대)', type: ItemType.FURNITURE, price: 120, description: '4단 대형 캣타워' },
  { name: '쿠션 방석', type: ItemType.FURNITURE, price: 25, description: '푹신한 원형 방석' },
  { name: '밥그릇', type: ItemType.FURNITURE, price: 15, description: '스테인리스 밥그릇' },
  { name: '물그릇', type: ItemType.FURNITURE, price: 15, description: '자동 급수기' },
  { name: '창문 해먹', type: ItemType.FURNITURE, price: 35, description: '창문에 부착하는 해먹' },
  { name: '스크래처', type: ItemType.FURNITURE, price: 30, description: '수직형 스크래처 기둥' },
  { name: '고양이 집', type: ItemType.FURNITURE, price: 60, description: '아늑한 원목 고양이 집' },

  // ── SPECIAL (4종) ──
  { name: '목욕 세트', type: ItemType.SPECIAL, price: 20, description: '샴푸 + 타올 세트', effectCleanliness: 40, effectHappiness: -10 },
  { name: '건강 검진', type: ItemType.SPECIAL, price: 30, description: '수의사 건강 검진', effectHealth: 30 },
  { name: '비타민', type: ItemType.SPECIAL, price: 15, description: '종합 영양 비타민', effectHealth: 15, effectFatigue: -10 },
  { name: '이름표', type: ItemType.SPECIAL, price: 10, description: '귀여운 이름표 목걸이' },
];

async function main() {
  console.log('🌱 Seeding database...');

  // 기존 데이터 정리
  await prisma.item.deleteMany();

  // 아이템 시드
  for (const item of items) {
    await prisma.item.create({ data: item });
  }

  console.log(`✅ ${items.length} items seeded`);
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
