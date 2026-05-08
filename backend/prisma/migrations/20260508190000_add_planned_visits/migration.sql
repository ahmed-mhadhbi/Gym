-- CreateEnum
CREATE TYPE "PlannedVisitStatus" AS ENUM ('PLANNED', 'COMPLETED', 'MISSED', 'CANCELLED');

-- CreateTable
CREATE TABLE "planned_visits" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "plannedStartTime" TIMESTAMP(3) NOT NULL,
    "plannedEndTime" TIMESTAMP(3),
    "status" "PlannedVisitStatus" NOT NULL DEFAULT 'PLANNED',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "planned_visits_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "planned_visits_memberId_plannedStartTime_idx" ON "planned_visits"("memberId", "plannedStartTime");

-- CreateIndex
CREATE INDEX "planned_visits_plannedStartTime_status_idx" ON "planned_visits"("plannedStartTime", "status");

-- AddForeignKey
ALTER TABLE "planned_visits" ADD CONSTRAINT "planned_visits_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "members"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
