#!/usr/bin/env bash
# Simpan PDF baru ke repo kalau isi folder cv berubah sejak PDF terakhir disimpan.
# Vercel lalu menerbitkan commit ini ke domain.
set -euo pipefail

pdf="react/public/resume.pdf"
last="$(git log -1 --format=%H -- "$pdf")"

# PDF selalu sedikit berbeda setiap dibuat, jadi yang dibandingkan adalah sumbernya.
if [ -n "$last" ] && git diff --quiet "$last" HEAD -- cv ':!cv/README.md' ':!cv/.gitignore'; then
  echo "CV tidak berubah, tidak ada yang disimpan."
  git checkout -- "$pdf"
  exit 0
fi

git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git add "$pdf"
if git diff-index --cached --quiet HEAD; then exit 0; fi
git commit -m "Perbarui PDF CV dari LaTeX"
git pull --rebase origin main
git push origin HEAD:main
