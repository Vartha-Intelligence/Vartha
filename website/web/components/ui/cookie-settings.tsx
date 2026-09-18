// Renders nothing today: the site sets no non-essential cookies, so there's
// nothing to configure. This is the one obvious place to wire a real consent
// banner (and a "manage cookies" trigger) if that ever changes.
export function CookieSettings() {
  return null;
}
