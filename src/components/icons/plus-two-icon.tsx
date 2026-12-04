import { createLucideIcon } from "lucide-react";

export const PlusTwoIcon = createLucideIcon({
  name: "PlusTwo",
  node: [
    // +
    ["path", { d: "M5 12h6", key: "plus-h" }],
    ["path", { d: "M8 9v6", key: "plus-v" }],
    // 2 (basado en el 2 de Lucide `numbers`, escalado 1.25x para igualar la altura de DnfIcon)
    [
      "path",
      {
        d: "M19 17H14.625a.625.625 0 0 1-.625-.625c0-3.35 5-3.665 5-6.875a2.5 2.5 0 0 0-2.5-2.5 3.125 3.125 0 0 0-2.5 1.25",
        key: "two",
      },
    ],
  ],
});
