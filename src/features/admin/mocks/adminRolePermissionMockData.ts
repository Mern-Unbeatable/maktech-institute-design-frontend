import type {
  AdminModeratorAccessId,
  AdminRolePermissionManagementDto,
} from "../types";

/** Access options, in the order shown in the "Moderator access" dialog. */
export const ADMIN_MODERATOR_ACCESS_IDS: readonly AdminModeratorAccessId[] = [
  "overview",
  "bookings",
  "customers",
  "services",
  "categories",
  "reviews",
  "blogPost",
  "ads",
  "messages",
];

/** Mock rows transcribed from the "Settings / Role & Permission" design (9 rows visible). */
export const ADMIN_ROLE_PERMISSION_MOCK_DATA: AdminRolePermissionManagementDto = {
  moderators: [
    {
      id: "moderator-1",
      name: "Albert Flores",
      email: "curtis.weaver@example.com",
      accessIds: ["overview"],
      status: "active",
    },
    {
      id: "moderator-2",
      name: "Marvin McKinney",
      email: "tanya.hill@example.com",
      accessIds: ["bookings"],
      status: "active",
    },
    {
      id: "moderator-3",
      name: "Dianne Russell",
      email: "michelle.rivera@example.com",
      accessIds: ["customers"],
      status: "active",
    },
    {
      id: "moderator-4",
      name: "Cameron Williamson",
      email: "tim.jennings@example.com",
      accessIds: ["services"],
      status: "active",
    },
    {
      id: "moderator-5",
      name: "Robert Fox",
      email: "felicia.reid@example.com",
      accessIds: ["categories"],
      status: "active",
    },
    {
      id: "moderator-6",
      name: "Jane Cooper",
      email: "dolores.chambers@example.com",
      accessIds: ["reviews"],
      status: "active",
    },
    {
      id: "moderator-7",
      name: "Brooklyn Simmons",
      email: "debra.holt@example.com",
      accessIds: ["blogPost"],
      status: "disabled",
    },
    {
      id: "moderator-8",
      name: "Wade Warren",
      email: "georgia.young@example.com",
      accessIds: ["ads"],
      status: "active",
    },
    {
      id: "moderator-9",
      name: "Jerome Bell",
      email: "sara.cruz@example.com",
      accessIds: ["messages"],
      status: "disabled",
    },
  ],
};