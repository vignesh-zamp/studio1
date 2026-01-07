import codes from './codes.json';

// In a real application, this would be securely managed.
export const otpCodes = codes as Record<string, number>;

/**
 * Calculates the current minute of the day (0-1439).
 * @returns The current minute of the day.
 */
export const getCurrentOTPIndex = (): number => {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
};
