// HTML Sanitization
export const safeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

// Countdown formatter
export const formatCountdown = (targetDate) => {
  const diff = targetDate - new Date();

  if (diff <= 0) {
    return {
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
      isExpired: true,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    isExpired: false,
  };
};

// Throttle utility
export const throttle = (func, delay) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
};

// LocalStorage helpers
export const getStoredItem = (key, defaultValue = []) => {
  try {
    return JSON.parse(
      localStorage.getItem(key) || JSON.stringify(defaultValue),
    );
  } catch {
    return defaultValue;
  }
};

export const setStoredItem = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// Copy to clipboard
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

// Generate ICS calendar file
export const generateCalendarFile = (event) => {
  const fileContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.place} - ${event.address}`,
    `LOCATION:${event.address}`,
    "DTSTART:20261212T033000Z",
    "DTEND:20261212T063000Z",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\n");

  const blob = new Blob([fileContent], {
    type: "text/calendar;charset=utf-8",
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${event.title.toLowerCase().replaceAll(" ", "-")}.ics`;
  link.click();
  URL.revokeObjectURL(link.href);
};

// API calls with error handling
export const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(endpoint, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return { ok: true, data: await response.json() };
  } catch (error) {
    return { ok: false, error: error.message };
  }
};
