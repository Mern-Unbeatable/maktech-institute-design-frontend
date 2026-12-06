import type { AdminBookOrderManagementDto } from "../types";

/**
 * Sample rows from the "Regular Customer Orders" design.
 * Values are kept as provided in the design, including the repeated ORD-1003 number
 * and the email on its second row.
 */
export const ADMIN_BOOK_ORDERS_MOCK_DATA: AdminBookOrderManagementDto = {
  orders: [
    {
      id: "order-1",
      orderNumber: "ORD-1001",
      customerName: "John Doe",
      email: "john@example.com",
      category: "Digital Marketing",
      bookName: "Digital Marketing For Dummies",
      items: 3,
      total: 450,
      currency: "BDT",
      orderedAt: "2026-05-01T00:00:00.000Z",
    },
    {
      id: "order-2",
      orderNumber: "ORD-1002",
      customerName: "Jane Smith",
      email: "jane@example.com",
      category: "Web Development",
      bookName: "This Is Marketing",
      items: 5,
      total: 320,
      currency: "BDT",
      orderedAt: "2026-04-30T00:00:00.000Z",
    },
    {
      id: "order-3",
      orderNumber: "ORD-1003",
      customerName: "Mike Johnson",
      email: "mike@example.com",
      category: "Mobile App Development",
      bookName: "Jab, Jab, Jab, Right Hook",
      items: 2,
      total: 180,
      currency: "BDT",
      orderedAt: "2026-04-29T00:00:00.000Z",
    },
    {
      id: "order-4",
      orderNumber: "ORD-1003",
      customerName: "Mike Johnson",
      email: "sarah@example.com",
      category: "AI & Data Science",
      bookName: "HTML and CSS",
      items: 4,
      total: 560,
      currency: "BDT",
      orderedAt: "2026-04-28T00:00:00.000Z",
    },
    {
      id: "order-5",
      orderNumber: "ORD-1004",
      customerName: "Sarah Wilson",
      email: "sarah@example.com",
      category: "Graphics Design",
      bookName: "Jab, Jab, Jab, Right Hook",
      items: 1,
      total: 95,
      currency: "BDT",
      orderedAt: "2026-04-27T00:00:00.000Z",
    },
    {
      id: "order-6",
      orderNumber: "ORD-1005",
      customerName: "Tom Brown",
      email: "tom@example.com",
      category: "Graphics Design",
      bookName: "Jab, Jab, Jab, Right Hook",
      items: 1,
      total: 95,
      currency: "BDT",
      orderedAt: "2026-04-30T00:00:00.000Z",
    },
  ],
};
