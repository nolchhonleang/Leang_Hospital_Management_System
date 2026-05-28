import { navItems } from "../constants/navigation";

const routeRoles = navItems.reduce((acc, item) => {
  const name = item.to === "/" ? "dashboard" : item.to.slice(1);
  acc[name] = item.roles;
  return acc;
}, {});

export function canAccessRoute(role, routeName) {
  const allowed = routeRoles[routeName];
  if (!allowed) return true;
  return allowed.includes(role || "admin");
}

export function getDefaultRouteForRole(role) {
  return "dashboard";
}
