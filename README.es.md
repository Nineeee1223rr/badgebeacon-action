# BadgeBeacon GitHub Action — Emitir certificados digitales verificables

[![GitHub Marketplace](https://img.shields.io/badge/Marketplace-BadgeBeacon%20Issue%20Verifiable%20Certificate-blue)](https://github.com/marketplace/actions/badgebeacon-issue-verifiable-certificate)
[![Release](https://img.shields.io/github/v/release/Nineeee1223rr/badgebeacon-action)](https://github.com/Nineeee1223rr/badgebeacon-action/releases)

**Idiomas:** [English](README.md) | [中文](README.zh-CN.md) | [Français](README.fr.md) | [Español](README.es.md)

Emite **certificados digitales verificables firmados con Ed25519** directamente desde GitHub Actions — sin trabajo manual, sin hojas de cálculo, sin PDFs para adjuntar uno por uno.

Perfecto para **hackathons, reconocimiento de contribuidores open source, bootcamps de programación y pipelines automatizados de exámenes CI**: cuando termina el workflow, cada destinatario recibe un certificado real con un enlace público de verificación y un PDF descargable.

## ¿Qué es un certificado verificable?

Un certificado verificable es una credencial digital cuya autenticidad cualquiera puede comprobar en línea. Cada certificado de BadgeBeacon está **firmado con Ed25519** y tiene una página pública de verificación, así que empleadores, organizadores de eventos y destinatarios pueden confirmar su autenticidad en segundos — sin iniciar sesión y sin contactar al emisor.

## Características

- **Firma criptográfica** — cada certificado está firmado con Ed25519, así que cualquiera puede verificar su autenticidad.
- **Verificación pública instantánea** — cada certificado tiene una página pública de verificación, accesible sin iniciar sesión.
- **PDF imprimible** — se genera un PDF A4 horizontal descargable para cada certificado.
- **Correo automático** — el correo de certificado con la marca puede enviarse automáticamente al destinatario.
- **Ejecución sin dependencias** — la acción funciona con Node.js, sin dependencias adicionales que instalar.

## Cómo funciona

1. Tu workflow llama a esta acción con un ID de plantilla y el nombre del destinatario.
2. La acción emite el certificado a través de la API de BadgeBeacon.
3. Recibes el ID del certificado, una URL pública de verificación y un enlace de descarga del PDF — listos para compartir o imprimir.

## Qué obtienes

Cada ejecución emite un certificado y devuelve todo lo necesario para compartirlo:

| Salida | Descripción |
|---|---|
| `code` | ID del certificado, por ej. `BB-2026-ABC123` |
| `verification-url` | Página pública de verificación del certificado |
| `pdf-url` | PDF A4 horizontal descargable del certificado |
| `status` | Estado en vivo del certificado recién emitido |

Los destinatarios pueden verificar el certificado en línea en cualquier momento, y el emisor puede enviarlo automáticamente por correo.

## Inicio rápido

1. En la **consola de emisor de BadgeBeacon**, ve a **Integrations & Webhooks** y crea una clave API de organización.
2. Guárdala en **Repository Settings → Secrets and variables → Actions** con el nombre `BADGEBEACON_API_KEY`.
3. Añade el paso a tu workflow:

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

Reemplaza `template-id` por el ID numérico de tu plantilla de certificado en la consola de emisor de BadgeBeacon.

## Entradas

| Entrada | Obligatoria | Por defecto | Descripción |
|---|---|---|---|
| `api-key` | Sí | — | Clave API de organización de BadgeBeacon (guardar en GitHub Secrets como `BADGEBEACON_API_KEY`) |
| `template-id` | Sí | — | ID numérico de la plantilla de certificado en tu consola de emisor de BadgeBeacon |
| `holder-name` | Sí | — | Nombre completo del destinatario del certificado |
| `holder-email` | No | `""` | Dirección de correo del destinatario |
| `issued-date` | No | hoy | Fecha de emisión en formato `YYYY-MM-DD` (hoy por defecto) |
| `auto-email` | No | `true` | Enviar automáticamente el correo de certificado con la marca cuando se indica `holder-email` (`true` / `false`) |
| `api-base` | No | `https://api.badgebeacon.com` | URL base de la API de BadgeBeacon |

## Salidas

| Salida | Descripción |
|---|---|
| `code` | ID del certificado emitido (por ej. `BB-2026-ABC123`) |
| `verification-url` | URL pública de verificación |
| `pdf-url` | URL de descarga del PDF A4 horizontal |
| `status` | Estado en vivo del certificado recién emitido |

## Preguntas frecuentes

**¿Qué es un certificado digital verificable?**
Un certificado digital cuya autenticidad puede comprobarse en línea. Cada certificado de BadgeBeacon está firmado con Ed25519 y tiene una página pública de verificación: cualquiera puede confirmar su autenticidad sin contactar al emisor.

**¿Cómo emito un certificado con esta acción?**
Añade la acción a un workflow, proporciona tu clave API de BadgeBeacon (como GitHub Secret), un ID de plantilla y el nombre del destinatario. La acción llama a la API de BadgeBeacon y devuelve el ID del certificado, la URL de verificación y el enlace al PDF.

**¿Qué necesito antes de usar esta acción?**
Una cuenta de emisor de BadgeBeacon, una clave API de organización (consola de emisor → Integrations & Webhooks) y un ID de plantilla de certificado desde tu consola de emisor.

**¿Los destinatarios pueden verificar el certificado sin cuenta?**
Sí. La página de verificación es pública: cualquiera con el enlace puede abrirla y confirmar la validez del certificado, sin iniciar sesión.

**¿El certificado tiene un PDF imprimible?**
Sí. Cada certificado emitido tiene un PDF A4 horizontal descargable.

## Enlaces

- BadgeBeacon: https://badgebeacon.com
- Verificar un certificado: https://badgebeacon.com/verify
- Informar de un problema: https://github.com/Nineeee1223rr/badgebeacon-action/issues

## Pricing (updated 2026-12-14)

- Free: unlimited badges, 200/day, 50/batch, personal-email 5-badge trial, BadgeBeacon branding.
- Starter: $49/year, 200 certificates/year.
- Core: $9/month or $90/year (pay 10 months, get 12), 200 certificates/month.
- Quota packs: 500/$25, 2,000/$79, 10,000/$299 (paid plans, 12 months).
- No card surcharge. Rollover capped at 400.
- Legal: https://badgebeacon.com/terms · https://badgebeacon.com/privacy-policy · https://badgebeacon.com/refund · https://badgebeacon.com/dpa
- Embed: `<script src="https://badgebeacon.com/embed/verify-widget.js" data-credential="BB-..." async></script>`
