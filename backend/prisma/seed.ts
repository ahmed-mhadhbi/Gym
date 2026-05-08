import { PrismaClient, Role, MembershipStatus, PaymentMethod } from "@prisma/client";
import bcrypt from "bcrypt";
import dayjs from "dayjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Password123!", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@gympro.com" },
    update: {},
    create: {
      name: "Gym Owner",
      email: "admin@gympro.com",
      password: passwordHash,
      role: Role.ADMIN,
      phone: "+1 555 000 1000"
    }
  });

  const trainer = await prisma.user.upsert({
    where: { email: "trainer@gympro.com" },
    update: {},
    create: {
      name: "Alex Trainer",
      email: "trainer@gympro.com",
      password: passwordHash,
      role: Role.TRAINER,
      phone: "+1 555 000 2000"
    }
  });

  const clientUser = await prisma.user.upsert({
    where: { email: "client@gympro.com" },
    update: {},
    create: {
      name: "Jamie Client",
      email: "client@gympro.com",
      password: passwordHash,
      role: Role.CLIENT,
      phone: "+1 555 000 3000"
    }
  });

  const [basic, standard, premium] = await Promise.all([
    prisma.membershipPlan.upsert({
      where: { name: "Basic" },
      update: {},
      create: { name: "Basic", price: 29.99, durationDays: 30 }
    }),
    prisma.membershipPlan.upsert({
      where: { name: "Standard" },
      update: {},
      create: { name: "Standard", price: 49.99, durationDays: 30 }
    }),
    prisma.membershipPlan.upsert({
      where: { name: "Premium" },
      update: {},
      create: { name: "Premium", price: 79.99, durationDays: 30 }
    })
  ]);

  const member = await prisma.member.upsert({
    where: { userId: clientUser.id },
    update: {},
    create: {
      userId: clientUser.id,
      membershipPlanId: premium.id,
      startDate: dayjs().subtract(10, "day").toDate(),
      endDate: dayjs().add(20, "day").toDate(),
      status: MembershipStatus.ACTIVE
    }
  });

  const yogaClass =
    (await prisma.gymClass.findFirst({
      where: {
        name: "Power Yoga",
        trainerId: trainer.id
      },
      orderBy: { createdAt: "asc" }
    })) ??
    (await prisma.gymClass.create({
      data: {
        name: "Power Yoga",
        trainerId: trainer.id,
        startTime: dayjs().add(1, "day").hour(8).minute(0).second(0).toDate(),
        capacity: 20
      }
    }));

  await prisma.booking.upsert({
    where: {
      classId_memberId: {
        classId: yogaClass.id,
        memberId: member.id
      }
    },
    update: {},
    create: {
      classId: yogaClass.id,
      memberId: member.id
    }
  });

  const existingWorkout = await prisma.workout.findFirst({
    where: {
      trainerId: trainer.id,
      memberId: member.id,
      name: "Full Body Starter",
      date: {
        gte: dayjs().startOf("day").toDate()
      }
    }
  });

  if (!existingWorkout) {
    await prisma.workout.create({
      data: {
        trainerId: trainer.id,
        memberId: member.id,
        name: "Full Body Starter",
        description: "A balanced full-body routine for beginners.",
        date: dayjs().toDate(),
        exercises: {
          create: [
            { name: "Goblet Squat", sets: 3, reps: 12, weight: 15 },
            { name: "Push-Up", sets: 3, reps: 10 },
            { name: "Plank", sets: 3, reps: 1 }
          ]
        }
      }
    });
  }

  const existingRecentPayment = await prisma.payment.findFirst({
    where: {
      memberId: member.id,
      paymentDate: {
        gte: dayjs().subtract(7, "day").startOf("day").toDate()
      }
    }
  });

  if (!existingRecentPayment) {
    await prisma.payment.create({
      data: {
        memberId: member.id,
        amount: 79.99,
        paymentDate: dayjs().subtract(2, "day").toDate(),
        paymentMethod: PaymentMethod.CARD
      }
    });
  }

  const existingTodayAttendance = await prisma.attendance.findFirst({
    where: {
      memberId: member.id,
      checkInTime: {
        gte: dayjs().startOf("day").toDate()
      }
    }
  });

  if (!existingTodayAttendance) {
    await prisma.attendance.create({
      data: {
        memberId: member.id,
        date: dayjs().startOf("day").toDate(),
        checkInTime: dayjs().subtract(1, "hour").toDate()
      }
    });
  }

  console.log("Seed complete", {
    admin: admin.email,
    trainer: trainer.email,
    client: clientUser.email
  });
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
