# BadgeBeacon GitHub Action

Issue Ed25519-signed verifiable digital certificates directly from GitHub Actions — ideal for **hackathons, open-source contributor recognition, coding bootcamps, and automated CI exam pipelines**.

## Quickstart

Store your organization API key (from **BadgeBeacon Issuer Console → Integrations & Webhooks**) in **Repository Settings → Secrets and variables → Actions** as `BADGEBEACON_API_KEY`.

```yaml
name: Issue Certificate

on:
  workflow_dispatch:
    inputs:
      holder_name:
        description: "Recipient full name"
        required: true
      holder_email:
        description: "Recipient email"
        required: false

jobs:
  issue:
    runs-on: ubuntu-latest
    steps:
      - name: Issue BadgeBeacon Certificate
        id: cert
        uses: Nineeee1223rr/badgebeacon-action@v1
        with:
          api-key: ${{ secrets.BADGEBEACON_API_KEY }}
          template-id: 1
          holder-name: ${{ inputs.holder_name }}
          holder-email: ${{ inputs.holder_email }}
          auto-email: true

      - name: Print verification link
        run: |
          echo "Certificate ID: ${{ steps.cert.outputs.code }}"
          echo "Verify live: ${{ steps.cert.outputs.verification-url }}"
          echo "Download PDF: ${{ steps.cert.outputs.pdf-url }}"
```

## Publishing to GitHub Marketplace (2 minutes)

1. Push this `github-action/` directory to a dedicated public repo (e.g. `Nineeee1223rr/badgebeacon-action`) so `action.yml` sits at the repository root.
2. On GitHub, click **Releases → Draft a new release**, check **"Publish this Action to the GitHub Marketplace"**, tag `v1.0.0` (and `v1`), and publish.
