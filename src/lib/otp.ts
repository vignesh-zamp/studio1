// This generates a static list of 1440 random 4-digit OTPs.
// In a real application, this would be securely managed.
export const otpCodes = Array.from({ length: 1440 }, () =>
  Math.floor(1000 + Math.random() * 9000)
);

/**
 * Calculates the current minute of the day (0-1439).
 * @returns The current minute of the day.
 */
export const getCurrentOTPIndex = (): number => {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
};
