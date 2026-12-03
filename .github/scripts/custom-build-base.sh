#!/usr/bin/env bash
# Include changes from earlier green pushes on which the build matrix was skipped.
set -euo pipefail

base=${PUSH_BEFORE:-}
if ! git merge-base --is-ancestor "${base:-missing}" HEAD 2>/dev/null; then
    base=$(git rev-parse HEAD^1)
fi

runs=$(gh api --method GET "repos/$GITHUB_REPOSITORY/actions/workflows/pull-request.yml/runs" \
    -f branch="$GITHUB_REF_NAME" -f event=push -f status=completed -F per_page=50 \
    --jq '.workflow_runs[] | [.id, .head_sha] | @tsv')
while read -r run sha; do
    [[ -n "$sha" ]] || continue
    git merge-base --is-ancestor "$sha" "$base" || continue
    # A matrix job includes the project in its name. A skipped matrix is just "build".
    built=$(gh api --paginate "repos/$GITHUB_REPOSITORY/actions/runs/$run/jobs?per_page=100" \
        --jq '.jobs[] | select(.name | startswith("build (")) | .conclusion')
    if [[ -n "$built" ]]; then
        # Replay that last push too if one of its builds failed.
        if grep -qvx success <<< "$built"; then base=$(git rev-parse "$sha^1"); else base=$sha; fi
        break
    fi
    base=$(git rev-parse "$sha^1")
done <<< "$runs"
echo "$base"
