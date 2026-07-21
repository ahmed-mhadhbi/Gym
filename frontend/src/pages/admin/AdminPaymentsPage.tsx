import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { adminNav } from "./adminNav";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { EmptyState, LoadingState } from "../../components/smart/SmartGymUI";
import { apiRequest, downloadApiFile, getErrorMessage } from "../../services/api";
import { useQuery } from "@tanstack/react-query";
import { Payment } from "../../types/models";

interface PaymentResponse {
  items: Payment[];
  total: number;
  page: number;
  pageSize: number;
}

const AdminPaymentsPage: React.FC = () => {
  const [isExporting, setIsExporting] = React.useState(false);
  const [exportError, setExportError] = React.useState<string | null>(null);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["payments"],
    queryFn: () => apiRequest<PaymentResponse>("/payments")
  });

  const payments = data?.items ?? [];

  const exportPayments = async () => {
    setExportError(null);
    setIsExporting(true);
    try {
      await downloadApiFile("/payments/export", "payments.csv");
    } catch (error: unknown) {
      setExportError(getErrorMessage(error, "Could not export payments"));
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <AppLayout title="Payments" subtitle="Track revenue and payment methods" navItems={adminNav}>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold">Recent Payments</h3>
          <Button variant="outline" onClick={exportPayments} disabled={isExporting}>
            {isExporting ? "Exporting…" : "Export CSV"}
          </Button>
        </div>
        {exportError ? <p role="alert" className="text-sm font-semibold text-rose-600 dark:text-rose-300">{exportError}</p> : null}
        {isError ? (
          <Card className="border-amber-500/40 bg-amber-500/10">
            <CardTitle>Could not load payments</CardTitle>
            <CardDescription>Try again when the API is reachable.</CardDescription>
          </Card>
        ) : null}
        {isLoading ? <LoadingState label="Loading payments" /> : null}
        {!isLoading && !isError && payments.length === 0 ? (
          <EmptyState title="No payments recorded" description="Payments will appear here after they are recorded." />
        ) : null}
        <div className="space-y-3 md:hidden">
          {payments.map((payment) => (
            <Card key={payment.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle>${payment.amount.toFixed(2)}</CardTitle>
                  <CardDescription>{new Date(payment.paymentDate).toLocaleDateString()}</CardDescription>
                </div>
                <Badge variant="success">{payment.paymentMethod}</Badge>
              </div>
              <div className="mt-4 rounded-xl bg-muted/35 p-3 text-sm">
                <p className="text-xs text-mutedForeground">Member</p>
                <p className="mt-1 font-semibold">{payment.memberId.slice(0, 8)}</p>
              </div>
            </Card>
          ))}
        </div>
        <div className="hidden overflow-x-auto rounded-2xl border border-border md:block">
          <table className="min-w-full text-sm">
            <thead className="bg-muted text-left">
              <tr>
                <th className="px-4 py-3">Payment ID</th>
                <th className="px-4 py-3">Member</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Method</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id} className="border-t border-border">
                  <td className="px-4 py-3">{payment.id.slice(0, 8)}</td>
                  <td className="px-4 py-3">{payment.memberId.slice(0, 6)}</td>
                  <td className="px-4 py-3">${payment.amount.toFixed(2)}</td>
                  <td className="px-4 py-3">{new Date(payment.paymentDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3">{payment.paymentMethod}</td>
                </tr>
              ))}
              {payments.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-mutedForeground">
                    No payments recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
};

export default AdminPaymentsPage;
