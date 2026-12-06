#!/usr/bin/env bash

export GIT_CONFIG_GLOBAL=/dev/null
export GIT_CONFIG_NOSYSTEM=1

lab=$(mktemp -d)
trap 'rm -rf -- "$lab"' EXIT

buat_repo() {
  git init --quiet --template= --initial-branch=main "$1"
  git -C "$1" config user.name 'Pelajar Lab'
  git -C "$1" config user.email 'pelajar@example.invalid'
}

commit_catatan() {
  git add catatan.txt
  git commit --quiet -m "$1"
}
