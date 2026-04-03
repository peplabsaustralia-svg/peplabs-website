export function getEmailDeliveryConfig(options: {
  fromEnvKey: string;
  toEnvKey: string;
  label: string;
}):
  | { from: string; to: string; mode?: "development" }
  | { error: string } {
  const from = process.env[options.fromEnvKey];
  const to = process.env[options.toEnvKey];

  if (!from || !to) {
    if (process.env.NODE_ENV !== "production") {
      return {
        from: `${options.label} Dev <dev@cardsurvive.local>`,
        to: "dev@cardsurvive.local",
        mode: "development",
      };
    }

    return {
      error: `${options.label} delivery is not configured yet. Add ${options.fromEnvKey} and ${options.toEnvKey}.`,
    };
  }

  return { from, to };
}
