-- CreateEnum
CREATE TYPE "CatBreed" AS ENUM ('KOREAN_SHORT_HAIR', 'MUNCHKIN', 'RUSSIAN_BLUE', 'SCOTTISH_FOLD', 'PERSIAN');

-- CreateEnum
CREATE TYPE "Personality" AS ENUM ('ACTIVE', 'LAZY', 'PLAYFUL', 'CALM', 'CURIOUS');

-- CreateEnum
CREATE TYPE "CatPattern" AS ENUM ('SOLID', 'STRIPED', 'SPOTTED', 'BICOLOR');

-- CreateEnum
CREATE TYPE "ItemType" AS ENUM ('FOOD', 'TOY', 'FURNITURE', 'SPECIAL');

-- CreateEnum
CREATE TYPE "AchievementType" AS ENUM ('FIRST_ADOPTION', 'FIRST_FEED', 'FIRST_PLAY', 'FIRST_CLEAN', 'REACH_LEVEL_5', 'REACH_LEVEL_10', 'REACH_LEVEL_20', 'REACH_LEVEL_50', 'COLLECT_10_ITEMS', 'COLLECT_30_ITEMS', 'BUY_FIRST_FURNITURE', 'DECORATE_ROOM', 'COMPLETE_10_MISSIONS', 'COMPLETE_50_MISSIONS', 'LOGIN_7_DAYS', 'LOGIN_30_DAYS', 'MAX_HAPPINESS', 'MAX_HEALTH', 'EARN_1000_COINS', 'EARN_10000_COINS');

-- CreateEnum
CREATE TYPE "MissionType" AS ENUM ('FEED', 'PLAY', 'CLEAN', 'LOGIN', 'SHOP_BUY', 'PET');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT,
    "nickname" TEXT NOT NULL,
    "avatar" TEXT,
    "coins" INTEGER NOT NULL DEFAULT 0,
    "level" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastLoginAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cats" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "breed" "CatBreed" NOT NULL,
    "personality" "Personality" NOT NULL,
    "furColor" TEXT NOT NULL,
    "eyeColor" TEXT NOT NULL,
    "pattern" "CatPattern" NOT NULL,
    "hunger" INTEGER NOT NULL DEFAULT 50,
    "happiness" INTEGER NOT NULL DEFAULT 50,
    "cleanliness" INTEGER NOT NULL DEFAULT 50,
    "health" INTEGER NOT NULL DEFAULT 100,
    "fatigue" INTEGER NOT NULL DEFAULT 0,
    "level" INTEGER NOT NULL DEFAULT 1,
    "exp" INTEGER NOT NULL DEFAULT 0,
    "birthDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastUpdatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cats_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rooms" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "theme" TEXT NOT NULL DEFAULT 'default',

    CONSTRAINT "rooms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "room_furniture" (
    "id" TEXT NOT NULL,
    "roomId" TEXT NOT NULL,
    "itemId" TEXT NOT NULL,
    "positionX" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "positionY" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "positionZ" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "rotation" DOUBLE PRECISION NOT NULL DEFAULT 0,

    CONSTRAINT "room_furniture_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "items" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "ItemType" NOT NULL,
    "price" INTEGER NOT NULL,
    "description" TEXT NOT NULL,
    "icon" TEXT,
    "effectHunger" INTEGER,
    "effectHappiness" INTEGER,
    "effectCleanliness" INTEGER,
    "effectHealth" INTEGER,
    "effectFatigue" INTEGER,

    CONSTRAINT "items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "inventory_items" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "itemId" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "inventory_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_achievements" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "achievementType" "AchievementType" NOT NULL,
    "unlockedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_achievements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "daily_missions" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "type" "MissionType" NOT NULL,
    "target" INTEGER NOT NULL,
    "progress" INTEGER NOT NULL DEFAULT 0,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "rewardCoins" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "daily_missions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_nickname_key" ON "users"("nickname");

-- CreateIndex
CREATE INDEX "cats_userId_idx" ON "cats"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "rooms_userId_key" ON "rooms"("userId");

-- CreateIndex
CREATE INDEX "room_furniture_roomId_idx" ON "room_furniture"("roomId");

-- CreateIndex
CREATE UNIQUE INDEX "items_name_key" ON "items"("name");

-- CreateIndex
CREATE UNIQUE INDEX "inventory_items_userId_itemId_key" ON "inventory_items"("userId", "itemId");

-- CreateIndex
CREATE UNIQUE INDEX "user_achievements_userId_achievementType_key" ON "user_achievements"("userId", "achievementType");

-- CreateIndex
CREATE INDEX "daily_missions_userId_date_idx" ON "daily_missions"("userId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "daily_missions_userId_date_type_key" ON "daily_missions"("userId", "date", "type");

-- AddForeignKey
ALTER TABLE "cats" ADD CONSTRAINT "cats_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rooms" ADD CONSTRAINT "rooms_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_furniture" ADD CONSTRAINT "room_furniture_roomId_fkey" FOREIGN KEY ("roomId") REFERENCES "rooms"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_furniture" ADD CONSTRAINT "room_furniture_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inventory_items" ADD CONSTRAINT "inventory_items_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inventory_items" ADD CONSTRAINT "inventory_items_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_achievements" ADD CONSTRAINT "user_achievements_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "daily_missions" ADD CONSTRAINT "daily_missions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
