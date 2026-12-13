# BadgeBeacon GitHub Action — Délivrer des certificats numériques vérifiables

[![GitHub Marketplace](https://img.shields.io/badge/Marketplace-BadgeBeacon%20Issue%20Verifiable%20Certificate-blue)](https://github.com/marketplace/actions/badgebeacon-issue-verifiable-certificate)
[![Release](https://img.shields.io/github/v/release/Nineeee1223rr/badgebeacon-action)](https://github.com/Nineeee1223rr/badgebeacon-action/releases)

**Langues :** [English](README.md) | [中文](README.zh-CN.md) | [Français](README.fr.md) | [Español](README.es.md)

Délivrez des **certificats numériques vérifiables signés Ed25519** directement depuis GitHub Actions — sans travail manuel, sans tableur, sans PDF à joindre un par un.

Idéal pour les **hackathons, la reconnaissance des contributeurs open source, les bootcamps de programmation et les pipelines d'examens CI automatisés** : quand le workflow se termine, chaque destinataire reçoit un vrai certificat avec un lien de vérification public et un PDF téléchargeable.

## Qu'est-ce qu'un certificat vérifiable ?

Un certificat vérifiable est un justificatif numérique dont n'importe qui peut vérifier l'authenticité en ligne. Chaque certificat BadgeBeacon est **signé Ed25519** et dispose d'une page de vérification publique : employeurs, organisateurs d'événements et destinataires peuvent confirmer son authenticité en quelques secondes — sans connexion, sans contacter l'émetteur.

## Fonctionnalités

- **Signature cryptographique** — chaque certificat est signé Ed25519, donc n'importe qui peut vérifier son authenticité.
- **Vérification publique instantanée** — chaque certificat dispose d'une page de vérification publique, accessible sans connexion.
- **PDF imprimable** — un PDF A4 paysage téléchargeable est généré pour chaque certificat.
- **E-mail automatique** — l'e-mail de certificat de marque peut être envoyé automatiquement au destinataire.
- **Exécution sans dépendance** — l'action fonctionne avec Node.js, sans dépendance supplémentaire à installer.

## Comment ça marche

1. Votre workflow appelle cette action avec un ID de modèle et le nom du destinataire.
2. L'action délivre le certificat via l'API BadgeBeacon.
3. Vous recevez l'ID du certificat, une URL de vérification publique et un lien de téléchargement PDF — prêts à partager ou à imprimer.

## Ce que vous obtenez

Chaque exécution délivre un certificat et renvoie tout ce qu'il faut pour le partager :

| Sortie | Description |
|---|---|
| `code` | ID du certificat, par ex. `BB-2026-ABC123` |
| `verification-url` | Page de vérification publique du certificat |
| `pdf-url` | PDF A4 paysage téléchargeable du certificat |
| `status` | Statut en direct du certificat nouvellement délivré |

Les destinataires peuvent vérifier le certificat en ligne à tout moment, et l'émetteur peut l'envoyer automatiquement par e-mail.

## Démarrage rapide

1. Dans la **console émetteur BadgeBeacon**, allez dans **Integrations & Webhooks** et créez une clé API d'organisation.
2. Enregistrez-la dans **Repository Settings → Secrets and variables → Actions** sous le nom `BADGEBEACON_API_KEY`.
3. Ajoutez l'étape à votre workflow :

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

Remplacez `template-id` par l'ID numérique de votre modèle de certificat dans la console émetteur BadgeBeacon.

## Entrées

| Entrée | Obligatoire | Par défaut | Description |
|---|---|---|---|
| `api-key` | Oui | — | Clé API d'organisation BadgeBeacon (à enregistrer dans GitHub Secrets sous `BADGEBEACON_API_KEY`) |
| `template-id` | Oui | — | ID numérique du modèle de certificat dans votre console émetteur BadgeBeacon |
| `holder-name` | Oui | — | Nom complet du destinataire du certificat |
| `holder-email` | Non | `""` | Adresse e-mail du destinataire |
| `issued-date` | Non | aujourd'hui | Date de délivrance au format `YYYY-MM-DD` (aujourd'hui par défaut) |
| `auto-email` | Non | `true` | Envoyer automatiquement l'e-mail de certificat de marque quand `holder-email` est renseigné (`true` / `false`) |
| `api-base` | Non | `https://api.badgebeacon.com` | URL de base de l'API BadgeBeacon |

## Sorties

| Sortie | Description |
|---|---|
| `code` | ID du certificat délivré (par ex. `BB-2026-ABC123`) |
| `verification-url` | URL de vérification publique |
| `pdf-url` | URL de téléchargement du PDF A4 paysage |
| `status` | Statut en direct du certificat nouvellement délivré |

## FAQ

**Qu'est-ce qu'un certificat numérique vérifiable ?**
Un certificat numérique dont l'authenticité peut être vérifiée en ligne. Chaque certificat BadgeBeacon est signé Ed25519 et dispose d'une page de vérification publique : n'importe qui peut confirmer son authenticité sans contacter l'émetteur.

**Comment délivrer un certificat avec cette action ?**
Ajoutez l'action à un workflow, fournissez votre clé API BadgeBeacon (en tant que GitHub Secret), un ID de modèle et le nom du destinataire. L'action appelle l'API BadgeBeacon et renvoie l'ID du certificat, l'URL de vérification et le lien PDF.

**De quoi ai-je besoin avant d'utiliser cette action ?**
Un compte émetteur BadgeBeacon, une clé API d'organisation (console émetteur → Integrations & Webhooks) et un ID de modèle de certificat depuis votre console émetteur.

**Les destinataires peuvent-ils vérifier le certificat sans compte ?**
Oui. La page de vérification est publique : toute personne disposant du lien peut l'ouvrir et confirmer la validité du certificat, sans connexion.

**Le certificat existe-t-il en PDF imprimable ?**
Oui. Chaque certificat délivré dispose d'un PDF A4 paysage téléchargeable.

## Liens

- BadgeBeacon : https://badgebeacon.com
- Vérifier un certificat : https://badgebeacon.com/verify
- Signaler un problème : https://github.com/Nineeee1223rr/badgebeacon-action/issues

## Pricing (updated 2026-12-14)

- Free: unlimited badges, 200/day, 50/batch, personal-email 5-badge trial, BadgeBeacon branding.
- Starter: $49/year, 200 certificates/year.
- Core: $9/month or $90/year (pay 10 months, get 12), 200 certificates/month.
- Quota packs: 500/$25, 2,000/$79, 10,000/$299 (paid plans, 12 months).
- No card surcharge. Rollover capped at 400.
- Legal: https://badgebeacon.com/terms · https://badgebeacon.com/privacy-policy · https://badgebeacon.com/refund · https://badgebeacon.com/dpa
- Embed: `<script src="https://badgebeacon.com/embed/verify-widget.js" data-credential="BB-..." async></script>`
