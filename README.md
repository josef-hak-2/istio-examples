# Istio examples

Short Istio configurations you can copy: routing, resilience, security, egress, Gateway API and k0rdent.

Site: https://josef-hak-2.github.io/istio-examples/

- `examples/` - one YAML file per example
- `examples.js` - title and description of each example
- `index.html`, `app.js`, `style.css` - the page; no build step

## Add an example

1. Put the file into `examples/`.
2. Check it: `istioctl validate -f examples/<file>`.
3. Add an entry to `examples.js`.

## Run locally

    python3 -m http.server

Then open http://localhost:8000. The page loads the YAML files with `fetch`, so opening `index.html` as a file does not work.
