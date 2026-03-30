export function addWatermark(userId: string): string {
  return `WM-${userId.slice(0, 8)}`;
}

export function preventCopy() {
  if (typeof window !== 'undefined') {
    document.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('copy', (e) => e.preventDefault());
    document.addEventListener('cut', (e) => e.preventDefault());
  }
}

export function validateSession(expiresAt: number): boolean {
  return Date.now() < expiresAt;
}

export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, 1000);
}
