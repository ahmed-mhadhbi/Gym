import dayjs, { Dayjs } from "dayjs";
import { PlannedVisitStatus } from "@prisma/client";
import { prisma } from "../config/prisma";
import { env } from "../config/env";

export type CrowdStatus = "LOW" | "MEDIUM" | "BUSY" | "VERY_BUSY";

const FORECAST_HOURS = Array.from({ length: 18 }, (_, index) => index + 5);
const HISTORY_WEEKS = 8;

export const crowdService = {
  getNow: async () => {
    const now = dayjs();
    const activeSince = now.subtract(env.averageWorkoutMinutes, "minute").toDate();

    const activeMembers = await prisma.attendance.groupBy({
      by: ["memberId"],
      where: {
        checkInTime: {
          gte: activeSince,
          lte: now.toDate()
        }
      }
    });

    const peopleInside = activeMembers.length;

    return {
      peopleInside,
      status: getCrowdStatus(peopleInside),
      estimatedUntil: now.add(env.averageWorkoutMinutes, "minute").toISOString(),
      averageWorkoutMinutes: env.averageWorkoutMinutes,
      thresholds: env.crowdThresholds,
      generatedAt: now.toISOString()
    };
  },

  getToday: async () => {
    const today = dayjs().startOf("day");
    const hourlyForecast = await buildForecastForDay(today);
    const bestTime = pickBestHour(hourlyForecast);
    const worstTime = pickWorstHour(hourlyForecast);

    return {
      date: today.toISOString(),
      bestTime,
      worstTime,
      hourlyForecast
    };
  },

  getWeek: async () => {
    const start = dayjs().startOf("day");
    const days = await Promise.all(
      Array.from({ length: 7 }, async (_, index) => {
        const day = start.add(index, "day");
        const hours = await buildForecastForDay(day);

        return {
          date: day.toISOString(),
          label: day.format("ddd"),
          hours
        };
      })
    );

    return {
      startsAt: start.toISOString(),
      hours: FORECAST_HOURS,
      days
    };
  },

  getSlotInsight: async (plannedStartTime: Date) => {
    const slot = dayjs(plannedStartTime).startOf("hour");
    const [plannedCount, averageCheckIns] = await Promise.all([
      countPlannedVisitsForHour(slot),
      getHistoricalAverageForHour(slot)
    ]);
    const estimatedPeople = Math.round(averageCheckIns + plannedCount);
    const status = getCrowdStatus(estimatedPeople);

    return {
      plannedStartTime: slot.toISOString(),
      plannedCount,
      historicalAverage: Number(averageCheckIns.toFixed(1)),
      estimatedPeople,
      status,
      isGoodTime: status === "LOW" || status === "MEDIUM"
    };
  },

  buildAdminSmartDashboard: async () => {
    const [now, today, week] = await Promise.all([
      crowdService.getNow(),
      crowdService.getToday(),
      crowdService.getWeek()
    ]);

    const tomorrow = dayjs().add(1, "day").startOf("day");
    const tomorrowEnd = tomorrow.endOf("day");
    const plannedTomorrow = await prisma.plannedVisit.findMany({
      where: {
        status: PlannedVisitStatus.PLANNED,
        plannedStartTime: {
          gte: tomorrow.toDate(),
          lte: tomorrowEnd.toDate()
        }
      },
      include: { member: { include: { user: true } } },
      orderBy: { plannedStartTime: "asc" }
    });

    const plannedByHour = plannedTomorrow.reduce<Record<number, number>>((acc, visit) => {
      const hour = dayjs(visit.plannedStartTime).hour();
      acc[hour] = (acc[hour] ?? 0) + 1;
      return acc;
    }, {});
    const mostPlannedHour = Object.entries(plannedByHour)
      .map(([hour, count]) => ({ hour: Number(hour), count }))
      .sort((a, b) => b.count - a.count)[0] ?? null;

    const missedPlannedVisits = await prisma.plannedVisit.count({
      where: {
        status: PlannedVisitStatus.MISSED,
        plannedStartTime: {
          gte: dayjs().subtract(7, "day").startOf("day").toDate()
        }
      }
    });

    return {
      now,
      today,
      week,
      tomorrow: {
        date: tomorrow.toISOString(),
        totalPlannedVisits: plannedTomorrow.length,
        mostPlannedHour: mostPlannedHour
          ? {
              label: formatHour(mostPlannedHour.hour),
              hour: mostPlannedHour.hour,
              count: mostPlannedHour.count
            }
          : null
      },
      missedPlannedVisits,
      suggestion: buildSuggestion(today.hourlyForecast)
    };
  },

  getAdminPlannedVisits: async () => {
    await markMissedPlans();

    return prisma.plannedVisit.findMany({
      where: {
        plannedStartTime: {
          gte: dayjs().startOf("day").toDate()
        },
        status: {
          in: [PlannedVisitStatus.PLANNED, PlannedVisitStatus.COMPLETED, PlannedVisitStatus.MISSED]
        }
      },
      include: { member: { include: { user: true } } },
      orderBy: { plannedStartTime: "asc" },
      take: 100
    });
  }
};

const buildForecastForDay = async (day: Dayjs) => {
  const plannedByHour = await getPlannedCountsByHour(day);
  const historicalByHour = await getHistoricalAveragesForWeekday(day);

  return FORECAST_HOURS.map((hour) => {
    const historicalAverage = historicalByHour[hour] ?? 0;
    const plannedCount = plannedByHour[hour] ?? 0;
    const estimatedPeople = Math.round(historicalAverage + plannedCount);

    return {
      hour,
      label: formatHour(hour),
      plannedCount,
      historicalAverage: Number(historicalAverage.toFixed(1)),
      estimatedPeople,
      status: getCrowdStatus(estimatedPeople),
      isGoodTime: estimatedPeople <= env.crowdThresholds.mediumMax
    };
  });
};

const getPlannedCountsByHour = async (day: Dayjs) => {
  const visits = await prisma.plannedVisit.findMany({
    where: {
      status: PlannedVisitStatus.PLANNED,
      plannedStartTime: {
        gte: day.startOf("day").toDate(),
        lte: day.endOf("day").toDate()
      }
    },
    select: { plannedStartTime: true }
  });

  return visits.reduce<Record<number, number>>((acc, visit) => {
    const hour = dayjs(visit.plannedStartTime).hour();
    acc[hour] = (acc[hour] ?? 0) + 1;
    return acc;
  }, {});
};

const getHistoricalAveragesForWeekday = async (targetDay: Dayjs) => {
  const historyStart = targetDay.subtract(HISTORY_WEEKS, "week").startOf("day");
  const historyEnd = targetDay.startOf("day");
  const attendance = await prisma.attendance.findMany({
    where: {
      checkInTime: {
        gte: historyStart.toDate(),
        lt: historyEnd.toDate()
      }
    },
    select: { checkInTime: true }
  });

  const weekday = targetDay.day();
  const occurrences = Math.max(countWeekdayOccurrences(historyStart, historyEnd, weekday), 1);

  return attendance
    .filter((item) => dayjs(item.checkInTime).day() === weekday)
    .reduce<Record<number, number>>((acc, item) => {
      const hour = dayjs(item.checkInTime).hour();
      acc[hour] = (acc[hour] ?? 0) + 1 / occurrences;
      return acc;
    }, {});
};

const getHistoricalAverageForHour = async (slot: Dayjs) => {
  const averages = await getHistoricalAveragesForWeekday(slot);
  return averages[slot.hour()] ?? 0;
};

const countPlannedVisitsForHour = async (slot: Dayjs) =>
  prisma.plannedVisit.count({
    where: {
      status: PlannedVisitStatus.PLANNED,
      plannedStartTime: {
        gte: slot.toDate(),
        lt: slot.add(1, "hour").toDate()
      }
    }
  });

export const getCrowdStatus = (count: number): CrowdStatus => {
  if (count <= env.crowdThresholds.lowMax) return "LOW";
  if (count <= env.crowdThresholds.mediumMax) return "MEDIUM";
  if (count <= env.crowdThresholds.busyMax) return "BUSY";
  return "VERY_BUSY";
};

export const formatHour = (hour: number) => `${hour.toString().padStart(2, "0")}:00`;

export const markMissedPlans = async () => {
  const cutoff = dayjs().subtract(env.plannedVisitCheckInWindowMinutes, "minute").toDate();

  await prisma.plannedVisit.updateMany({
    where: {
      status: PlannedVisitStatus.PLANNED,
      plannedStartTime: { lt: cutoff }
    },
    data: { status: PlannedVisitStatus.MISSED }
  });
};

const countWeekdayOccurrences = (start: Dayjs, end: Dayjs, weekday: number) => {
  let cursor = start.startOf("day");
  let count = 0;

  while (cursor.isBefore(end)) {
    if (cursor.day() === weekday) {
      count += 1;
    }
    cursor = cursor.add(1, "day");
  }

  return count;
};

const pickBestHour = (hours: Awaited<ReturnType<typeof buildForecastForDay>>) =>
  [...hours].sort((a, b) => a.estimatedPeople - b.estimatedPeople || a.hour - b.hour)[0] ?? null;

const pickWorstHour = (hours: Awaited<ReturnType<typeof buildForecastForDay>>) =>
  [...hours].sort((a, b) => b.estimatedPeople - a.estimatedPeople || a.hour - b.hour)[0] ?? null;

const buildSuggestion = (hourlyForecast: Awaited<ReturnType<typeof buildForecastForDay>>) => {
  const worst = pickWorstHour(hourlyForecast);
  const quietWindow = hourlyForecast.filter((hour) => hour.status === "LOW").slice(0, 2);
  const hasBusyHour = worst?.status === "BUSY" || worst?.status === "VERY_BUSY";

  if (worst && hasBusyHour && quietWindow.length >= 2) {
    return `${worst.label} is usually very busy. Create a quiet-hour reward between ${quietWindow[0].label} and ${quietWindow[1].label}.`;
  }

  if (worst && hasBusyHour) {
    return `${worst.label} is your busiest expected slot today. Consider nudging members toward earlier low-crowd hours.`;
  }

  if (quietWindow.length >= 2) {
    return `Crowd pressure looks light today. Promote ${quietWindow[0].label} to ${quietWindow[1].label} as an easy-start window for members.`;
  }

  return "Crowd data is still warming up. Encourage members to plan visits so the forecast improves.";
};
