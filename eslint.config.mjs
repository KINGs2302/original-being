import next from "eslint-config-next";

const config = [
  { ignores: [".next/**", ".agents/**", "next-env.d.ts"] },
  ...next,
  // Reading localStorage / matchMedia after mount is deliberate (avoids hydration mismatch)
  { rules: { "react-hooks/set-state-in-effect": "warn" } },
];

export default config;
