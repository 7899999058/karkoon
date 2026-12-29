#!/usr/bin/env bash
# Kaarkun - put the Seed to Sprout rules and notification functions on Firebase.
#
# Run it as the owner of the Firebase project, in Google Cloud Shell
# (https://shell.cloud.google.com, signed in with the same Google account):
#
#   git clone https://github.com/7899999058/karkoon.git
#   cd karkoon
#   bash firebase-deploy.sh YOUR-PROJECT-ID
#
# The project ID is shown in the Firebase console under Project settings.
# The project must be on the Blaze plan, because functions need it.
set -euo pipefail

PROJECT="${1:-}"
if [ -z "$PROJECT" ]; then echo "Usage: bash firebase-deploy.sh YOUR-PROJECT-ID"; exit 1; fi
for f in firebase.json firestore.rules functions-index.js functions-package.json; do
  [ -f "$f" ] || { echo "Missing $f - run this from the folder that holds the Kaarkun files."; exit 1; }
done

# The repository keeps every file in one flat folder; Firebase wants the functions in their own folder.
rm -rf functions
mkdir functions
cp functions-index.js functions/index.js
cp functions-package.json functions/package.json
(cd functions && npm install --no-audit --no-fund)

if command -v firebase >/dev/null 2>&1; then FB="firebase"; else FB="npx -y firebase-tools@latest"; fi
$FB deploy --project "$PROJECT" --only firestore:rules,functions

echo
echo "Done. If the first run stops with a permissions message about Eventarc, wait five minutes and run it again."
