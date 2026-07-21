import { bookingRepository } from "../repositories/booking.repository";
import { classRepository } from "../repositories/class.repository";
import { memberRepository } from "../repositories/member.repository";
import { ApiError } from "../utils/apiError";
import { getPagination } from "../utils/pagination";

export const bookingService = {
  create: async (input: { classId: string; memberId: string }) => {
    const gymClass = await classRepository.findById(input.classId);
    if (!gymClass) {
      throw new ApiError(404, "Class not found");
    }

    const member = await memberRepository.findById(input.memberId);
    if (!member) {
      throw new ApiError(404, "Member not found");
    }

    const existingBooking = await bookingRepository.findForClassAndMember(input.classId, input.memberId);
    if (existingBooking) {
      throw new ApiError(409, "You are already booked for this class");
    }

    const currentBookings = gymClass.bookings.length;
    if (currentBookings >= gymClass.capacity) {
      throw new ApiError(400, "Class is full");
    }

    return bookingRepository.create({
      gymClass: { connect: { id: input.classId } },
      member: { connect: { id: input.memberId } }
    });
  },

  getById: async (id: string) => {
    const booking = await bookingRepository.findById(id);
    if (!booking) throw new ApiError(404, "Booking not found");
    return booking;
  },

  list: async (params: { page?: string; pageSize?: string; memberId?: string; classId?: string }) => {
    const pagination = getPagination(params.page, params.pageSize);
    const [items, total] = await Promise.all([
      bookingRepository.list({
        memberId: params.memberId,
        classId: params.classId,
        skip: pagination.skip,
        take: pagination.take
      }),
      bookingRepository.count({ memberId: params.memberId, classId: params.classId })
    ]);

    return {
      items,
      total,
      page: pagination.page,
      pageSize: pagination.pageSize
    };
  },

  cancel: async (id: string) => {
    const booking = await bookingRepository.findById(id);
    if (!booking) throw new ApiError(404, "Booking not found");
    await bookingRepository.delete(id);
  }
};
