export const isValidEmail = (v='') =>
  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(v.trim());

export const isValidPhone = (v='') => {
  const s = v.replace(/[^\d+]/g, '');
  return (
    /^\+?\d{10,15}$/.test(s) ||                 // generic intl
    /^(?:\+91[-\s]?)?\d{10}$/.test(s)           // India-friendly
  );
};

export const isLikelyName = (v='') =>
  /^[A-Za-z]+(?:\s+[A-Za-z.'-]+)+$/.test(v.trim()); // at least two tokens
