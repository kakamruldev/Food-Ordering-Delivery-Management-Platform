export type Role = "admin" | "customer" |"restaurant_owner"|"delivery_agent";

export const USER_ROLE = {
  admin: "admin",
  customer: "customer",
  restaurant_owner:"restaurant_owner",
  delivery_agent:"delivery_agent"

} as const;
