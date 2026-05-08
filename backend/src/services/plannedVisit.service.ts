import dayjs from "dayjs";
import { PlannedVisitStatus } from "@prisma/client";
import { prisma } from "../config/prisma";
import { env } from "../config/env";
import { ApiError } from "../utils/apiError";
import { memberRepository } from "../repositories/member.repository";
import { crowdService, markMissedPlans } from "./crowd.service";

export const plannedVisitService = {
  listForUser: async (userId: string) => {
    const member = await getMemberForUser(userId);
    await markMissedPlans();

    const visits = await prisma.plannedVisit.findMany({
      where: {
        memberId: member.id,
        status: {
          in: [PlannedVisitStatus.PLANNED, PlannedVisitStatus.COMPLETED, PlannedVisitStatus.MISSED]
        },
        plannedStartTime: {
          gte: dayjs().subtract(1, "day").startOf("day").toDate()
        }
      },
      orderBy: { plannedStartTime: "asc" }
    });

    const enriched = await Promise.all(
      visits.map(async (visit) => ({
        ...visit,
        insight: await crowdService.getSlotInsight(visit.plannedStartTime)
      }))
    );

    const tomorrowStart = dayjs().add(1, "day").startOf("day");
    const tomorrowEnd = tomorrowStart.endOf("day");
    const tomorrowPlan =
      enriched.find((visit) => {
        const plannedAt = dayjs(visit.plannedStartTime);
        return (
          visit.status === PlannedVisitStatus.PLANNED &&
          plannedAt.isAfter(tomorrowStart.subtract(1, "millisecond")) &&
          plannedAt.isBefore(tomorrowEnd.add(1, "millisecond"))
        );
      }) ?? null;

    return {
      items: enriched,
      tomorrowPlan
    };
  },

  createForUser: async (userId: string, input: { plannedStartTime: string; plannedEndTime?: string }) => {
    const member = await getMemberForUser(userId);
    const plannedStartTime = dayjs(input.plannedStartTime).startOf("hour");

    if (!plannedStartTime.isValid()) {
      throw new ApiError(400, "Invalid planned start time");
    }

    if (plannedStartTime.isBefore(dayjs().startOf("hour"))) {
      throw new ApiError(400, "Planned visit must be in the future");
    }

    const plannedEndTime = input.plannedEndTime
      ? dayjs(input.plannedEndTime).toDate()
      : plannedStartTime.add(env.averageWorkoutMinutes, "minute").toDate();

    const visit = await prisma.plannedVisit.create({
      data: {
        memberId: member.id,
        plannedStartTime: plannedStartTime.toDate(),
        plannedEndTime
      }
    });

    return {
      visit,
      insight: await crowdService.getSlotInsight(visit.plannedStartTime)
    };
  },

  cancelForUser: async (userId: string, plannedVisitId: string) => {
    const member = await getMemberForUser(userId);
    const visit = await prisma.plannedVisit.findUnique({ where: { id: plannedVisitId } });

    if (!visit || visit.memberId !== member.id) {
      throw new ApiError(404, "Planned visit not found");
    }

    if (visit.status !== PlannedVisitStatus.PLANNED) {
      throw new ApiError(400, "Only planned visits can be cancelled");
    }

    return prisma.plannedVisit.update({
      where: { id: plannedVisitId },
      data: { status: PlannedVisitStatus.CANCELLED }
    });
  },

  completeMatchingPlan: async (memberId: string, checkInTime: Date) => {
    const checkedInAt = dayjs(checkInTime);
    const windowStart = checkedInAt.subtract(env.plannedVisitCheckInWindowMinutes, "minute").toDate();
    const windowEnd = checkedInAt.add(env.plannedVisitCheckInWindowMinutes, "minute").toDate();

    const plan = await prisma.plannedVisit.findFirst({
      where: {
        memberId,
        status: PlannedVisitStatus.PLANNED,
        plannedStartTime: {
          gte: windowStart,
          lte: windowEnd
        }
      },
      orderBy: { plannedStartTime: "asc" }
    });

    if (!plan) {
      return null;
    }

    return prisma.plannedVisit.update({
      where: { id: plan.id },
      data: { status: PlannedVisitStatus.COMPLETED }
    });
  }
};

const getMemberForUser = async (userId: string) => {
  const member = await memberRepository.findByUserId(userId);

  if (!member) {
    throw new ApiError(404, "Member profile not found");
  }

  return member;
};
