# `tinox docker` only packages the compiled binary -- it has no notion of
# extra runtime files an app reads via a relative path (see Main.tnx:
# open("assets/codeblock.js") for the companion asset server). This layers
# that on top of tinox docker's own image instead of duplicating its
# runtime-library detection logic:
#
#   tinox docker           # builds tinox-ui-demo:latest (binary only)
#   docker compose build   # layers assets/ on top using this Dockerfile
#   docker compose up
FROM tinox-ui-demo:latest
COPY assets /app/assets
