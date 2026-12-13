<p align="left">
  <a href="https://badgebeacon.com">
    <img src="https://badgebeacon.com/logos/badgebeacon-wordmark.png" alt="BadgeBeacon" height="38" />
  </a>
</p>

# BadgeBeacon GitHub Action — Issue Verifiable Digital Certificates

[![GitHub Marketplace](https://img.shields.io/badge/Marketplace-BadgeBeacon%20Issue%20Verifiable%20Certificate-blue)](https://github.com/marketplace/actions/badgebeacon-issue-verifiable-certificate)
[![Release](https://img.shields.io/github/v/release/Nineeee1223rr/badgebeacon-action)](https://github.com/Nineeee1223rr/badgebeacon-action/releases)

**Languages:** [English](README.md) | [中文](README.zh-CN.md) | [Français](README.fr.md) | [Español](README.es.md)

Issue **Ed25519-signed verifiable digital certificates** directly from GitHub Actions — no manual work, no spreadsheets, no PDFs to attach by hand.

Perfect for **hackathons, open-source contributor recognition, coding bootcamps, and automated CI exam pipelines**: when a workflow finishes, every recipient gets a real certificate with a public verification link and a downloadable PDF.

## What is a verifiable certificate?

A verifiable certificate is a digital credential whose authenticity anyone can check online. Each BadgeBeacon certificate is **Ed25519-signed** and has a public verification page, so employers, event organizers, and recipients can confirm it is genuine in seconds — no login required, no need to contact the issuer.

## Features

- **Cryptographically signed** — every certificate is Ed25519-signed, so anyone can verify it is genuine.
- **Instant public verification** — each certificate gets a live verification page anyone can open, no login required.
- **Printable PDF** — a downloadable A4 landscape PDF is generated for every certificate.
- **Automatic email** — the branded certificate email can be sent to the recipient automatically.
- **Zero-dependency runner** — the action runs on Node.js with no extra dependencies to install.

## How it works

1. Your workflow calls this action with a template ID and the recipient's name.
2. The action issues the certificate through the BadgeBeacon API.
3. You get back the certificate ID, a public verification URL, and a PDF download link — ready to share or print.

## What you get

Each run issues one certificate and returns everything you need to share it:

| Output | What it is |
|---|---|
| `code` | Certificate ID, e.g. `BB-2026-ABC123` |
| `verification-url` | Public live verification page for the certificate |
| `pdf-url` | Downloadable A4 landscape PDF of the certificate |
| `status` | Live status of the newly issued certificate |

Recipients can verify the certificate online at any time, and the issuer can email it automatically.

## Quickstart

1. In the **BadgeBeacon Issuer Console**, go to **Integrations & Webhooks** and create an organization API key.
2. Store it in **Repository Settings → Secrets and variables → Actions** as `BADGEBEACON_API_KEY`.
3. Add the step to your workflow:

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

Replace `template-id` with the numeric ID of your certificate template from the BadgeBeacon Issuer Console.

## Inputs

| Input | Required | Default | Description |
|---|---|---|---|
| `api-key` | Yes | — | BadgeBeacon organization API key (store in GitHub Secrets as `BADGEBEACON_API_KEY`) |
| `template-id` | Yes | — | Numeric certificate template ID from your BadgeBeacon Issuer Console |
| `holder-name` | Yes | — | Full name of the certificate recipient |
| `holder-email` | No | `""` | Recipient email address |
| `issued-date` | No | today | Issue date in `YYYY-MM-DD` format (defaults to today) |
| `auto-email` | No | `true` | Send the branded certificate email automatically when `holder-email` is set (`true` / `false`) |
| `api-base` | No | `https://api.badgebeacon.com` | BadgeBeacon API base URL |

## Outputs

| Output | Description |
|---|---|
| `code` | Issued certificate ID (e.g. `BB-2026-ABC123`) |
| `verification-url` | Public live verification URL |
| `pdf-url` | Public A4 landscape PDF download URL |
| `status` | Live status of the newly issued certificate |

## FAQ

**What is a verifiable digital certificate?**
A digital certificate whose authenticity can be checked online. Each BadgeBeacon certificate is Ed25519-signed and has a public verification page, so anyone can confirm it is genuine without contacting the issuer.

**How do I issue a certificate with this action?**
Add the action to a workflow, provide your BadgeBeacon API key (as a GitHub Secret), a template ID, and the recipient's name. The action calls the BadgeBeacon API and returns the certificate ID, verification URL, and PDF link.

**What do I need before using this action?**
A BadgeBeacon issuer account, an organization API key (from Issuer Console → Integrations & Webhooks), and a certificate template ID from your Issuer Console.

**Can recipients verify the certificate without an account?**
Yes. The verification page is public — anyone with the link can open it and confirm the certificate is valid, no login required.

**Is the certificate a PDF I can print?**
Yes. Every issued certificate has a downloadable A4 landscape PDF.

## Links

- BadgeBeacon: https://badgebeacon.com
- Verify a certificate: https://badgebeacon.com/verify
- Report an issue: https://github.com/Nineeee1223rr/badgebeacon-action/issues

## Pricing (updated 2026-12-14)

- Free: unlimited badges, 200/day, 50/batch, personal-email 5-badge trial, BadgeBeacon branding.
- Starter: $49/year, 200 certificates/year.
- Core: $9/month or $90/year (pay 10 months, get 12), 200 certificates/month.
- Quota packs: 500/$25, 2,000/$79, 10,000/$299 (paid plans, 12 months).
- No card surcharge. Rollover capped at 400.
- Legal: https://badgebeacon.com/terms · https://badgebeacon.com/privacy-policy · https://badgebeacon.com/refund · https://badgebeacon.com/dpa
- Embed: `<script src="https://badgebeacon.com/embed/verify-widget.js" data-credential="BB-..." async></script>`
