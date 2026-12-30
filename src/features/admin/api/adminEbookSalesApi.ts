import { env } from "@/config/env";
import { ApiClient } from "@/lib/http/ApiClient";

import { authHeaders } from "./adminStudentsApi";

const apiClient = new ApiClient(env.NEXT_PUBLIC_API_BASE_URL);

export interface AdminEbookSale {
  id: string;
  orderNumber: string;
  transactionId: string | null;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  paymentMethod: string;
  amountMinor: number;
  /** True once an admin has resent the email. */
  isManual: boolean;
  paidAt: string;
  /** `null` means the PDF email has not been delivered. */
  emailedAt: string | null;
}

export interface AdminEbookSaleList {
  items: AdminEbookSale[];
  pagination: { page: number; pageSize: number; totalItems: number; totalPages: number };
  stats: { totalSales: number; revenueMinor: number; todaySales: number; notEmailed: number };
}

export async function listAdminEbookSales(params: {
  search?: string;
  page: number;
  pageSize: number;
}): Promise<AdminEbookSaleList> {
  const res = await apiClient.get<{ data: AdminEbookSaleList }>("/ebooks/sales", {
    headers: authHeaders(),
    params,
  });
  return res.data;
}

export async function resendAdminEbookSale(id: string, email: string): Promise<AdminEbookSale> {
  const res = await apiClient.post<{ data: AdminEbookSale }>(
    `/ebooks/sales/${id}/resend`,
    { email },
    { headers: authHeaders() },
  );
  return res.data;
}

export async function deleteAdminEbookSale(id: string): Promise<void> {
  await apiClient.delete(`/ebooks/sales/${id}`, { headers: authHeaders() });
}
