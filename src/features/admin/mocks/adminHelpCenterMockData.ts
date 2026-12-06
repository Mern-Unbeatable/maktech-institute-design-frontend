import type { AdminHelpCenterManagementDto } from "../types";

/** Sample message from the "Request Details" design. Same copy is reused for every mock row. */
const SAMPLE_MESSAGE =
  "Please ensure the car is clean and in good condition before pickup. I would appreciate a smooth and comfortable ride. Please arrive at the pickup location on time. Thank you!";

/** Mock rows transcribed from the "Help Center" design. */
export const ADMIN_HELP_CENTER_MOCK_DATA: AdminHelpCenterManagementDto = {
  requests: [
    {
      id: "help-1",
      name: "Rajesh Kumar",
      email: "tim.jennings@example.com",
      phone: "+880 1717954191",
      subject: "Web Development",
      message: SAMPLE_MESSAGE,
      status: "resolved",
    },
    {
      id: "help-2",
      name: "Aisha Verma",
      email: "deanna.curtis@example.com",
      phone: "+880 1837777251",
      subject: "Graphics Design",
      message: SAMPLE_MESSAGE,
      status: "rejected",
    },
    {
      id: "help-3",
      name: "Priya Nair",
      email: "debra.holt@example.com",
      phone: "+880 1867587579",
      subject: "App Development",
      message: SAMPLE_MESSAGE,
      status: "new",
    },
    {
      id: "help-4",
      name: "Neha Iyer",
      email: "felicia.reid@example.com",
      phone: "+880 1867587579",
      subject: "App Development",
      message: SAMPLE_MESSAGE,
      status: "new",
    },
    {
      id: "help-5",
      name: "Deepa Joshi",
      email: "bill.sanders@example.com",
      phone: "+880 1867587579",
      subject: "App Development",
      message: SAMPLE_MESSAGE,
      status: "new",
    },
    {
      id: "help-6",
      name: "Kavya Reddy",
      email: "jessica.hanson@example.com",
      phone: "+880 1867587579",
      subject: "App Development",
      message: SAMPLE_MESSAGE,
      status: "new",
    },
  ],
};
