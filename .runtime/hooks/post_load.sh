#!/bin/bash
# Rascolls post-load hook: fetch private data and load it via load_rascolls_data

set -euo pipefail

DATA_PKG_DIR=/tmp/rascolls-data-pkg
DATA_BRANCH="${DATA_BRANCH:-main}"

if [ "${FETCH_PRIVATE_DATA:-}" = "true" ]; then
	echo "[post_load] Fetching secret from AWS Secrets Manager..."

	GITHUB_TOKEN=$(aws secretsmanager get-secret-value \
		--secret-id "ci/rascolls/load" \
		--query "SecretString" \
		--output text | jq -r '.github' 2>/dev/null || true)

	if command -v apk &>/dev/null; then apk add git; fi

	echo "[post_load] Cloning private repository..."
	if [ -n "$GITHUB_TOKEN" ]; then
		echo "[post_load] Using token-based auth"
		git clone "https://x-access-token:${GITHUB_TOKEN}@github.com/archesproject/rascolls-data-pkg.git" "${DATA_PKG_DIR}"
	else
		echo "[post_load] WARNING: No GitHub token found, falling back to SSH"
		if command -v apk &>/dev/null; then apk add openssh-client; fi
		git clone "git@github.com:archesproject/rascolls-data-pkg.git" "${DATA_PKG_DIR}"
	fi
	git -C "${DATA_PKG_DIR}" switch "$DATA_BRANCH"
	
	chown -R arches:root "${DATA_PKG_DIR}"
	chmod -R 770 "${DATA_PKG_DIR}"

	echo "[post_load] Repository contents:"
	ls -la "${DATA_PKG_DIR}"/

	echo "[post_load] Running load_rascolls_data..."
	${WEB_ROOT}/ENV/bin/python manage.py load_rascolls_data "${DATA_PKG_DIR}"
	echo "[post_load] load_rascolls_data completed successfully"
fi
