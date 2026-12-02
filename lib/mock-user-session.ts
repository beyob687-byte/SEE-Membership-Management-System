import { ROUTES } from "@/lib/routes";

export const MOCK_USER_SESSION_COOKIE = "see_mock_user_id";

export type MockUserRole = "member" | "admin" | "finance";

export const MOCK_ROLE_DASHBOARD_ROUTES: Record<MockUserRole, string> = {
  member: ROUTES.PROFILE,
  admin: ROUTES.ADMIN,
  finance: ROUTES.FINANCE,
};
