# BadgeBeacon GitHub Action — 颁发可验证数字证书

[![GitHub Marketplace](https://img.shields.io/badge/Marketplace-BadgeBeacon%20Issue%20Verifiable%20Certificate-blue)](https://github.com/marketplace/actions/badgebeacon-issue-verifiable-certificate)
[![Release](https://img.shields.io/github/v/release/Nineeee1223rr/badgebeacon-action)](https://github.com/Nineeee1223rr/badgebeacon-action/releases)

**语言：** [English](README.md) | [中文](README.zh-CN.md) | [Français](README.fr.md) | [Español](README.es.md)

直接在 GitHub Actions 里颁发 **Ed25519 签名的可验证数字证书**——不用手动操作，不用表格，不用一个个贴 PDF。

非常适合**黑客松、开源贡献者表彰、编程训练营和自动化 CI 考试流程**：工作流跑完，每个获得者都能拿到一张真实证书，附带公开验证链接和可下载的 PDF。

## 什么是可验证证书？

可验证证书是一种数字凭证，任何人都能在线核查它的真伪。每张 BadgeBeacon 证书都经过 **Ed25519 签名**，并配有公开验证页，雇主、活动组织者和获得者都能在几秒内确认它是真的——不用登录，也不用联系发证方。

## 功能特点

- **加密签名**——每张证书都经过 Ed25519 签名，任何人都能验证它是真的。
- **即时公开验证**——每张证书都有一个公开验证页，任何人都能打开查看，不用登录。
- **可打印 PDF**——每张证书都会生成一个可下载的 A4 横版 PDF。
- **自动发邮件**——可以自动把品牌证书邮件发给获得者。
- **零依赖运行**——本 Action 用 Node.js 运行，不用额外安装依赖。

## 工作原理

1. 你的工作流调用本 Action，传入模板 ID 和获得者姓名。
2. Action 通过 BadgeBeacon API 颁发证书。
3. 你会拿到证书编号、公开验证链接和 PDF 下载链接，随时可以分享或打印。

## 你能拿到什么

每次运行颁发一张证书，并返回分享它所需的全部内容：

| 输出 | 说明 |
|---|---|
| `code` | 证书编号，例如 `BB-2026-ABC123` |
| `verification-url` | 公开验证页链接 |
| `pdf-url` | 可下载的 A4 横版 PDF 链接 |
| `status` | 新颁发证书的实时状态 |

获得者可以随时在线验证证书，颁发者也可以自动发邮件通知。

## 快速开始

1. 在 **BadgeBeacon 颁发者控制台**里，进入 **Integrations & Webhooks**，创建一个组织 API 密钥。
2. 把它存到 **Repository Settings → Secrets and variables → Actions**，名字叫 `BADGEBEACON_API_KEY`。
3. 在工作流里加上这一步：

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

把 `template-id` 换成你在 BadgeBeacon 颁发者控制台里的证书模板数字 ID。

## 输入参数

| 输入 | 必填 | 默认值 | 说明 |
|---|---|---|---|
| `api-key` | 是 | — | BadgeBeacon 组织 API 密钥（存到 GitHub Secrets，名字叫 `BADGEBEACON_API_KEY`） |
| `template-id` | 是 | — | BadgeBeacon 颁发者控制台里的证书模板数字 ID |
| `holder-name` | 是 | — | 证书获得者的全名 |
| `holder-email` | 否 | `""` | 获得者的邮箱地址 |
| `issued-date` | 否 | 今天 | 颁发日期，格式 `YYYY-MM-DD`（默认今天） |
| `auto-email` | 否 | `true` | 填了 `holder-email` 时是否自动发品牌证书邮件（`true` / `false`） |
| `api-base` | 否 | `https://api.badgebeacon.com` | BadgeBeacon API 地址 |

## 输出参数

| 输出 | 说明 |
|---|---|
| `code` | 颁发的证书编号（例如 `BB-2026-ABC123`） |
| `verification-url` | 公开验证链接 |
| `pdf-url` | 公开 A4 横版 PDF 下载链接 |
| `status` | 新颁发证书的实时状态 |

## 常见问题

**什么是可验证数字证书？**
一种可以在线核查真伪的数字证书。每张 BadgeBeacon 证书都经过 Ed25519 签名，并配有公开验证页，任何人都能确认它是真的，不用联系发证方。

**怎么用这个 Action 颁发证书？**
在工作流里加上这个 Action，提供你的 BadgeBeacon API 密钥（存为 GitHub Secret）、模板 ID 和获得者姓名。Action 会调用 BadgeBeacon API，返回证书编号、验证链接和 PDF 链接。

**用之前需要准备什么？**
一个 BadgeBeacon 颁发者账号、一个组织 API 密钥（颁发者控制台 → Integrations & Webhooks）、一个证书模板 ID（颁发者控制台里有）。

**获得者不用账号也能验证证书吗？**
可以。验证页是公开的，任何人拿到链接都能打开确认证书有效，不用登录。

**证书有可以打印的 PDF 吗？**
有。每张颁发的证书都有一个可下载的 A4 横版 PDF。

## 链接

- BadgeBeacon：https://badgebeacon.com
- 验证证书：https://badgebeacon.com/verify
- 反馈问题：https://github.com/Nineeee1223rr/badgebeacon-action/issues

## Pricing (updated 2026-12-14)

- Free: unlimited badges, 200/day, 50/batch, personal-email 5-badge trial, BadgeBeacon branding.
- Starter: $49/year, 200 certificates/year.
- Core: $9/month or $90/year (pay 10 months, get 12), 200 certificates/month.
- Quota packs: 500/$25, 2,000/$79, 10,000/$299 (paid plans, 12 months).
- No card surcharge. Rollover capped at 400.
- Legal: https://badgebeacon.com/terms · https://badgebeacon.com/privacy-policy · https://badgebeacon.com/refund · https://badgebeacon.com/dpa
- Embed: `<script src="https://badgebeacon.com/embed/verify-widget.js" data-credential="BB-..." async></script>`
