import { AttendanceMethod } from "@prisma/client";
import { attendanceRepository } from "../repositories/attendance.repository";
import { memberRepository } from "../repositories/member.repository";
import { ApiError } from "../utils/apiError";
import { getPagination } from "../utils/pagination";
import { verifyCheckInToken } from "../utils/checkin";
import { plannedVisitService } from "./plannedVisit.service";

export const attendanceService = {
  create: async (input: { memberId: string; date: string; checkInTime: string; method?: AttendanceMethod }) => {
    const member = await memberRepository.findById(input.memberId);
    if (!member) {
      throw new ApiError(404, "Member not found");
    }

    const attendance = await attendanceRepository.create({
      member: { connect: { id: input.memberId } },
      date: new Date(input.date),
      checkInTime: new Date(input.checkInTime),
      method: input.method ?? AttendanceMethod.MANUAL
    });

    await plannedVisitService.completeMatchingPlan(input.memberId, attendance.checkInTime);

    return attendance;
  },

  qrCheckIn: async (token: string) => {
    const payload = verifyCheckInToken(token);
    if (payload.type !== "checkin") {
      throw new ApiError(400, "Invalid QR token");
    }

    const attendance = await attendanceRepository.create({
      member: { connect: { id: payload.memberId } },
      date: new Date(),
      checkInTime: new Date(),
      method: AttendanceMethod.QR
    });

    await plannedVisitService.completeMatchingPlan(payload.memberId, attendance.checkInTime);

    return attendance;
  },

  list: async (params: { page?: string; pageSize?: string; memberId?: string }) => {
    const pagination = getPagination(params.page, params.pageSize);
    const [items, total] = await Promise.all([
      attendanceRepository.list({ memberId: params.memberId, skip: pagination.skip, take: pagination.take }),
      attendanceRepository.count({ memberId: params.memberId })
    ]);

    return {
      items,
      total,
      page: pagination.page,
      pageSize: pagination.pageSize
    };
  },

  delete: async (id: string) => {
    await attendanceRepository.delete(id);
  }
};
