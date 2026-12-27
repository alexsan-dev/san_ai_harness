#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
SITE_DIR="${ROOT_DIR}/site"
ENV_FILE="${ROOT_DIR}/.env.deploy"
DOCS_URL="https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md#err-site-deploy"

die_deploy() {
  local message="$1"
  local fix="$2"
  local exit_code="${3:-1}"
  echo "[ERR_SITE_DEPLOY] ${message}" >&2
  echo "-> Fix: ${fix}" >&2
  echo "-> Docs: ${DOCS_URL}" >&2
  exit "${exit_code}"
}

DRY_RUN=false

usage() {
  cat <<'EOF'
Usage: bash scripts/deploy-site.sh [--dry-run] [--help]

Deploys the static landing page in site/ to a VPS over SSH + rsync.

Options:
  --dry-run    Pass --dry-run --itemize-changes to rsync (skips remote mkdir & curl check)
  -h, --help   Show this help message

Required environment variables (or defined in local .env.deploy, ignored by Git):
  DEPLOY_SSH_HOST          VPS hostname or IP address
  DEPLOY_SSH_USER          SSH login user
  DEPLOY_REMOTE_PATH       Absolute web root path (>= 2 path segments, e.g. /home/user/htdocs/site)

Optional environment variables:
  DEPLOY_SSH_PORT              SSH port (default: 22)
  DEPLOY_SSH_KEY_FILE          Path to SSH private key file
  DEPLOY_SSH_KNOWN_HOSTS_FILE  Path to known_hosts file (enables StrictHostKeyChecking=yes)
  DEPLOY_SITE_URL              Public HTTPS URL checked via curl -fsSI after deploy
EOF
}

for arg in "$@"; do
  case "${arg}" in
    --dry-run)
      DRY_RUN=true
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      usage >&2
      die_deploy "Unknown option: ${arg}" "Run 'bash scripts/deploy-site.sh --help' to inspect valid options." 2
      ;;
  esac
done

# Load local .env.deploy only outside CI when present, without overwriting exported env vars
if [ -z "${CI:-}" ] && [ -f "${ENV_FILE}" ] && [ -r "${ENV_FILE}" ]; then
  while IFS= read -r raw_line || [ -n "${raw_line}" ]; do
    line="${raw_line%%#*}"
    line="$(printf '%s' "${line}" | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//')"
    [ -z "${line}" ] && continue
    case "${line}" in
      export\ *) line="${line#export }" ;;
    esac
    if [[ "${line}" =~ ^([A-Za-z_][A-Za-z0-9_]*)=(.*)$ ]]; then
      key="${BASH_REMATCH[1]}"
      val="${BASH_REMATCH[2]}"
      val="${val%\"}"
      val="${val#\"}"
      val="${val%\'}"
      val="${val#\'}"
      if [ -z "${!key:-}" ]; then
        export "${key}=${val}"
      fi
    fi
  done < "${ENV_FILE}"
fi

# Local static asset pre-flight checks
for asset in index.html styles.css app.js favicon.svg og-card.png; do
  if [ ! -s "${SITE_DIR}/${asset}" ]; then
    die_deploy "Missing or empty required static asset: site/${asset}" "Restore site/${asset} (run 'npm run site:og' for og-card.png) and retry."
  fi
done

for bin in rsync ssh; do
  if ! command -v "${bin}" >/dev/null 2>&1; then
    die_deploy "Required binary not found in PATH: ${bin}" "Install ${bin} (e.g. apt-get install -y ${bin}) and retry."
  fi
done

# Required environment variables
missing_vars=()
for req_var in DEPLOY_SSH_HOST DEPLOY_SSH_USER DEPLOY_REMOTE_PATH; do
  if [ -z "${!req_var:-}" ]; then
    missing_vars+=("${req_var}")
  fi
done
if [ "${#missing_vars[@]}" -gt 0 ]; then
  die_deploy "Missing required environment variable(s): ${missing_vars[*]}" "Set them in .env.deploy (local) or GitHub Secrets (CI)."
fi

DEPLOY_SSH_PORT="${DEPLOY_SSH_PORT:-22}"
if ! [[ "${DEPLOY_SSH_PORT}" =~ ^[0-9]+$ ]] || [ "${DEPLOY_SSH_PORT}" -lt 1 ] || [ "${DEPLOY_SSH_PORT}" -gt 65535 ]; then
  die_deploy "Invalid DEPLOY_SSH_PORT: ${DEPLOY_SSH_PORT}" "Set DEPLOY_SSH_PORT to an integer between 1 and 65535."
fi

if [[ "${DEPLOY_SSH_HOST}" =~ [[:space:]] ]] || ! [[ "${DEPLOY_SSH_HOST}" =~ ^[A-Za-z0-9._:-]+$ ]]; then
  die_deploy "Invalid DEPLOY_SSH_HOST." "Set DEPLOY_SSH_HOST to a clean hostname or IP address without spaces."
fi

if [[ "${DEPLOY_SSH_USER}" =~ [[:space:]] ]] || ! [[ "${DEPLOY_SSH_USER}" =~ ^[A-Za-z0-9._-]+$ ]]; then
  die_deploy "Invalid DEPLOY_SSH_USER." "Set DEPLOY_SSH_USER to a valid SSH username without spaces."
fi

# Strip trailing slashes (except root '/') and validate safe remote directory
REMOTE_PATH="${DEPLOY_REMOTE_PATH}"
while [ "${#REMOTE_PATH}" -gt 1 ] && [[ "${REMOTE_PATH}" == */ ]]; do
  REMOTE_PATH="${REMOTE_PATH%/}"
done

if [[ "${REMOTE_PATH}" != /* ]] || [[ "${REMOTE_PATH}" =~ [[:space:]] ]] || [[ "${REMOTE_PATH}" == *".."* ]] || ! [[ "${REMOTE_PATH}" =~ ^/[A-Za-z0-9._/@:+-]+$ ]]; then
  die_deploy "Unsafe DEPLOY_REMOTE_PATH." "Use a clean absolute path without spaces, '..', or shell metacharacters."
fi

# Block dangerous root or top-level system parents before rsync --delete
IFS='/' read -r -a path_parts <<< "${REMOTE_PATH#/}"
if [ "${#path_parts[@]}" -lt 2 ]; then
  die_deploy "Refusing unsafe DEPLOY_REMOTE_PATH (${REMOTE_PATH})." "Use an absolute web root with at least 2 path segments (e.g. /home/user/htdocs/site)."
fi

case "${REMOTE_PATH}" in
  /|/bin|/boot|/dev|/etc|/home|/lib|/lib64|/mnt|/opt|/proc|/root|/run|/sbin|/srv|/sys|/tmp|/usr|/var|/var/www)
    die_deploy "Refusing protected system directory for DEPLOY_REMOTE_PATH: ${REMOTE_PATH}" "Point DEPLOY_REMOTE_PATH to your dedicated site web root directory."
    ;;
esac

# Build shell-safe SSH options
SSH_OPTS=(-p "${DEPLOY_SSH_PORT}" -o BatchMode=yes -o ConnectTimeout=15)

if [ -n "${DEPLOY_SSH_KEY_FILE:-}" ]; then
  if [ ! -f "${DEPLOY_SSH_KEY_FILE}" ] || [ ! -r "${DEPLOY_SSH_KEY_FILE}" ]; then
    die_deploy "DEPLOY_SSH_KEY_FILE is missing or unreadable: ${DEPLOY_SSH_KEY_FILE}" "Verify the key file path and chmod 600 permissions."
  fi
  SSH_OPTS+=(-i "${DEPLOY_SSH_KEY_FILE}" -o IdentitiesOnly=yes)
fi

if [ -n "${DEPLOY_SSH_KNOWN_HOSTS_FILE:-}" ]; then
  if [ ! -f "${DEPLOY_SSH_KNOWN_HOSTS_FILE}" ] || [ ! -r "${DEPLOY_SSH_KNOWN_HOSTS_FILE}" ]; then
    die_deploy "DEPLOY_SSH_KNOWN_HOSTS_FILE is missing or unreadable: ${DEPLOY_SSH_KNOWN_HOSTS_FILE}" "Verify the known_hosts file path and read permissions."
  fi
  SSH_OPTS+=(-o StrictHostKeyChecking=yes -o "UserKnownHostsFile=${DEPLOY_SSH_KNOWN_HOSTS_FILE}")
else
  SSH_OPTS+=(-o StrictHostKeyChecking=accept-new)
fi

printf -v RSYNC_SSH_CMD '%q ' ssh "${SSH_OPTS[@]}"
RSYNC_SSH_CMD="${RSYNC_SSH_CMD% }"

RSYNC_ARGS=(
  -avz
  --delete
  --checksum
  --delay-updates
  --chmod=Du=rwx,Dg=rx,Do=rx,Fu=rw,Fg=r,Fo=r
  --exclude=.DS_Store
  --exclude='*.map'
  -e "${RSYNC_SSH_CMD}"
)

# Always stage site/ cleanly into a temporary dir to inject SHA-256 cache-busting hashes
# (and domain OG/canonical metadata when DEPLOY_SITE_URL is set) without dirtying Git.
SITE_BASE_URL=""
if [ -n "${DEPLOY_SITE_URL:-}" ]; then
  SITE_BASE_URL="${DEPLOY_SITE_URL%/}"
  if ! [[ "${SITE_BASE_URL}" =~ ^https?://[A-Za-z0-9._:-]+(/[A-Za-z0-9._/~%-]*)?$ ]]; then
    die_deploy "Invalid DEPLOY_SITE_URL." "Use a clean http:// or https:// URL without spaces or special HTML/shell characters."
  fi
fi

STAGE_DIR="$(mktemp -d)"
cleanup_stage() {
  if [ -n "${STAGE_DIR:-}" ] && [ -d "${STAGE_DIR}" ]; then
    rm -rf "${STAGE_DIR}"
  fi
}
trap cleanup_stage EXIT

cp -a "${SITE_DIR}/." "${STAGE_DIR}/"
DEPLOY_SOURCE_DIR="${STAGE_DIR}"

if command -v node >/dev/null 2>&1; then
  STAGE_DIR="${STAGE_DIR}" SITE_BASE_URL="${SITE_BASE_URL}" node -e '
    const crypto = require("node:crypto");
    const fs = require("node:fs");
    const path = require("node:path");

    const stageDir = process.env.STAGE_DIR;
    const base = process.env.SITE_BASE_URL || "";
    const shortHash = (file) =>
      crypto.createHash("sha256").update(fs.readFileSync(path.join(stageDir, file))).digest("hex").slice(0, 10);

    const cssHash = shortHash("styles.css");
    const jsHash = shortHash("app.js");
    const ogHash = shortHash("og-card.png");

    const indexPath = path.join(stageDir, "index.html");
    let html = fs.readFileSync(indexPath, "utf8");
    html = html.replace(/href="styles\.css(?:\?v=[^"]*)?"/g, `href="styles.css?v=${cssHash}"`);
    html = html.replace(/src="app\.js(?:\?v=[^"]*)?"/g, `src="app.js?v=${jsHash}"`);

    const rawOgRe = /https:\/\/raw\.githubusercontent\.com\/alexsan-dev\/san_ai_harness\/main\/site\/og-card\.png(?:\?v=[^"]*)?/g;
    if (base) {
      html = html.replace(rawOgRe, `${base}/og-card.png?v=${ogHash}`);
      html = html.replace(
        "  <!-- DEPLOY_CANONICAL_META -->",
        `  <link rel="canonical" href="${base}/"/>\n  <meta property="og:url" content="${base}/"/>`
      );
    } else {
      html = html.replace(
        rawOgRe,
        `https://raw.githubusercontent.com/alexsan-dev/san_ai_harness/main/site/og-card.png?v=${ogHash}`
      );
    }

    fs.writeFileSync(indexPath, html, "utf8");
    console.log(`[deploy-site] Staged cache-busted assets (css=${cssHash}, js=${jsHash}, og=${ogHash}${base ? ", domain=" + base : ""})`);
  '
else
  echo "[deploy-site] Warning: node not found; deploying site/ without dynamic hash cache-busting." >&2
fi

if [ "${DRY_RUN}" = "true" ]; then
  echo "[deploy-site] Dry-run enabled: syncing site/ -> ${DEPLOY_SSH_USER}@${DEPLOY_SSH_HOST}:${REMOTE_PATH}/"
  RSYNC_ARGS+=(--dry-run --itemize-changes)
else
  echo "[deploy-site] Ensuring remote directory ${REMOTE_PATH} exists..."
  ssh "${SSH_OPTS[@]}" "${DEPLOY_SSH_USER}@${DEPLOY_SSH_HOST}" "mkdir -p -- '${REMOTE_PATH}'"
  echo "[deploy-site] Syncing site/ -> ${DEPLOY_SSH_USER}@${DEPLOY_SSH_HOST}:${REMOTE_PATH}/"
fi

rsync "${RSYNC_ARGS[@]}" "${DEPLOY_SOURCE_DIR}/" "${DEPLOY_SSH_USER}@${DEPLOY_SSH_HOST}:${REMOTE_PATH}/"

if [ "${DRY_RUN}" = "false" ] && [ -n "${DEPLOY_SITE_URL:-}" ]; then
  if command -v curl >/dev/null 2>&1; then
    echo "[deploy-site] Verifying HTTP status for ${DEPLOY_SITE_URL}..."
    HTTP_STATUS="$(curl -fsSI --max-time 15 "${DEPLOY_SITE_URL}" | head -n 1 | tr -d '\r')"
    echo "[deploy-site] Smoke check passed: ${HTTP_STATUS}"
  else
    echo "[deploy-site] curl not installed; skipping DEPLOY_SITE_URL smoke check."
  fi
fi

echo "[deploy-site] Done."
