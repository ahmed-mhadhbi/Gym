export type Role = "ADMIN" | "TRAINER" | "CLIENT";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  profileImageUrl?: string;
  createdAt?: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  durationDays: number;
}

export interface Member {
  id: string;
  userId: string;
  membershipPlanId: string;
  startDate: string;
  endDate: string;
  status: string;
  user?: User;
  membershipPlan?: MembershipPlan;
}

export interface Payment {
  id: string;
  memberId: string;
  amount: number;
  paymentDate: string;
  paymentMethod: string;
}

export interface GymClass {
  id: string;
  name: string;
  trainerId: string;
  startTime: string;
  capacity: number;
}

export interface Booking {
  id: string;
  classId: string;
  memberId: string;
}

export interface WorkoutExercise {
  id: string;
  workoutId: string;
  name: string;
  sets?: number;
  reps?: number;
  weight?: number;
  completed: boolean;
}

export interface Workout {
  id: string;
  trainerId: string;
  memberId: string;
  name: string;
  description?: string;
  date: string;
  exercises?: WorkoutExercise[];
}

export interface Attendance {
  id: string;
  memberId: string;
  date: string;
  checkInTime: string;
  method: string;
}
