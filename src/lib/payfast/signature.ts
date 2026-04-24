import crypto from "crypto";

/**
 * Matches PHP's urlencode(): encodes spaces as + and percent-encodes everything
 * except A-Z a-z 0-9 - _ .  PHP encodes ! ' ( ) * ~ which encodeURIComponent leaves raw,
 * and this difference causes PayFast's PHP-based signature verification to fail.
 */
function phpUrlencode(str: string): string {
  return encodeURIComponent(str)
    .replace(/!/g, "%21")
    .replace(/'/g, "%27")
    .replace(/\(/g, "%28")
    .replace(/\)/g, "%29")
    .replace(/\*/g, "%2A")
    .replace(/~/g, "%7E")
    .replace(/%20/g, "+");
}

export function buildSignature(
  params: Record<string, string>,
  passphrase: string,
  { excludeKey }: { excludeKey?: string } = {},
): string {
  const queryString = Object.entries(params)
    .filter(([k, v]) => v !== "" && k !== excludeKey)
    .map(([k, v]) => `${k}=${phpUrlencode(v.trim())}`)
    .join("&");

  const withPassphrase = passphrase
    ? `${queryString}&passphrase=${phpUrlencode(passphrase.trim())}`
    : queryString;

  return crypto.createHash("md5").update(withPassphrase).digest("hex");
}
