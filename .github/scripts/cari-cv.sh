#!/usr/bin/env bash
# Cari file LaTeX utama di folder cv dan tentukan mesin yang cocok.
# Hasil: ada, folder, file, mesin (ditulis ke GITHUB_OUTPUT)
set -euo pipefail

out="${GITHUB_OUTPUT:-/dev/stdout}"
main=""

# File utama adalah file yang memuat \documentclass.
mapfile -t files < <(grep -rlE --include='*.tex' '^[[:space:]]*\\documentclass' cv 2>/dev/null | sort || true)

if [ "${#files[@]}" -eq 0 ]; then
  echo "Belum ada file LaTeX di folder cv. Website memakai react/public/resume.pdf yang ada." >&2
  echo "ada=false" >> "$out"
  exit 0
fi

if [ "${#files[@]}" -eq 1 ]; then
  main="${files[0]}"
else
  # Lebih dari satu: pilih berdasarkan nama yang lazim.
  for name in main resume cv; do
    for file in "${files[@]}"; do
      base="$(basename "$file" .tex)"
      if [ -z "$main" ] && [ "${base,,}" = "$name" ]; then main="$file"; fi
    done
  done
fi

if [ -z "$main" ]; then
  echo "::error::Ada beberapa file LaTeX utama: ${files[*]}. Ganti nama file CV menjadi main.tex." >&2
  exit 1
fi

# Paket font sistem hanya bisa dipakai dengan XeLaTeX atau LuaLaTeX.
folder="$(dirname "$main")"
if grep -rqE --include='*.tex' --include='*.cls' --include='*.sty' '^[^%]*\{(luacode|luatexbase)\}' "$folder"; then
  mesin="-pdflua"
elif grep -rqE --include='*.tex' --include='*.cls' --include='*.sty' '^[^%]*\{[^}]*(fontspec|unicode-math|polyglossia|xeCJK)[^}]*\}' "$folder"; then
  mesin="-pdfxe"
else
  mesin="-pdf"
fi

echo "File CV: $main, mesin: $mesin" >&2
{
  echo "ada=true"
  echo "folder=$folder"
  echo "file=$(basename "$main")"
  echo "mesin=$mesin"
} >> "$out"
