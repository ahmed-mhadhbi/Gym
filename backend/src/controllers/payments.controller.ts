import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { paymentService } from "../services/payment.service";
import { memberRepository } from "../repositories/member.repository";
import { Role } from "@prisma/client";
import { Parser } from "@json2csv/plainjs";

export const createPayment = asyncHandler(async (req: Request, res: Response) => {
  const payment = await paymentService.create(req.body);
  res.status(201).json(payment);
});

export const listPayments = asyncHandler(async (req: Request, res: Response) => {
  let memberId = req.query.memberId as string | undefined;

  if (req.user?.role === Role.CLIENT) {
    const member = await memberRepository.findByUserId(req.user.id);
    if (!member) {
      res.status(404).json({ message: "Member profile not found" });
      return;
    }
    memberId = member.id;
  }

  const result = await paymentService.list({
    page: req.query.page as string,
    pageSize: req.query.pageSize as string,
    memberId
  });
  res.json(result);
});

export const updatePayment = asyncHandler(async (req: Request, res: Response) => {
  const payment = await paymentService.update(req.params.id, req.body);
  res.json(payment);
});

export const deletePayment = asyncHandler(async (req: Request, res: Response) => {
  await paymentService.delete(req.params.id);
  res.status(204).send();
});

export const exportPayments = asyncHandler(async (req: Request, res: Response) => {
  const result = await paymentService.list({
    page: "1",
    pageSize: "1000",
    memberId: req.query.memberId as string | undefined
  });

  const parser = new Parser({ fields: ["id", "memberId", "amount", "paymentDate", "paymentMethod"] });
  const csv = parser.parse(result.items.map((item) => ({
    id: item.id,
    memberId: item.memberId,
    amount: item.amount,
    paymentDate: item.paymentDate,
    paymentMethod: item.paymentMethod
  })));

  res.header("Content-Type", "text/csv");
  res.attachment("payments.csv");
  res.send(csv);
});
