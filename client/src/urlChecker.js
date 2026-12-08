const IPv4_PATTERN =
  /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
const COMMON_MULTI_LABEL_SUFFIXES = new Set([
  "co.in",
  "com.in",
  "gov.in",
  "net.in",
  "org.in",
  "co.uk",
  "com.au",
  "co.nz",
  "co.jp",
]);
const COMMON_BRAND_LABELS = new Set([
  "amazon",
  "apple",
  "facebook",
  "google",
  "instagram",
  "microsoft",
  "paypal",
  "whatsapp",
]);

export function analyzeUrl(input) {
  const trimmed = input.trim();

  if (!trimmed || trimmed.length > 2048) {
    return { valid: false, warnings: [] };
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, warnings: [] };
  }

  if (
    !["http:", "https:"].includes(parsed.protocol) ||
    !parsed.hostname ||
    /\s/.test(trimmed)
  ) {
    return { valid: false, warnings: [] };
  }

  const hostname = parsed.hostname.toLowerCase();
  const labels = hostname.replace(/^\[|\]$/g, "").split(".");
  const suffix = labels.slice(-2).join(".");
  const registrableLabel = COMMON_MULTI_LABEL_SUFFIXES.has(suffix)
    ? labels.at(-3)
    : labels.at(-2);
  const isIpAddress =
    IPv4_PATTERN.test(hostname) ||
    (hostname.startsWith("[") && hostname.endsWith("]"));
  const warnings = [];

  if (parsed.protocol === "http:") warnings.push("http");
  if (isIpAddress) warnings.push("ip");
  if (labels.some((label) => label.startsWith("xn--"))) warnings.push("punycode");
  if (parsed.username || parsed.password) warnings.push("credentials");
  if (labels.length > 5) warnings.push("subdomains");
  if (
    labels.some((label) => COMMON_BRAND_LABELS.has(label)) &&
    !COMMON_BRAND_LABELS.has(registrableLabel)
  ) {
    warnings.push("brandInSubdomain");
  }
  if (hostname.length > 60) warnings.push("longDomain");
  if (parsed.port && !["80", "443"].includes(parsed.port)) warnings.push("port");

  return {
    valid: true,
    hostname,
    warnings,
  };
}
