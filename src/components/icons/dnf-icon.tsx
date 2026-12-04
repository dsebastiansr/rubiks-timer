import { createLucideIcon } from "lucide-react";

export const DnfIcon = createLucideIcon({
  name: "Dnf",
  node: [
    // D
    ["path", { d: "M2 7h2a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H2Z", key: "d" }],
    // N
    ["path", { d: "M10 17V7l5 10V7", key: "n" }],
    // F
    ["path", { d: "M18 17V7h4", key: "f-stem" }],
    ["path", { d: "M18 12h3", key: "f-bar" }],
  ],
});
