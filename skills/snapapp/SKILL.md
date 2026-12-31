---
name: snapapp
description: Use SnapApp's OAuth 2.1 MCP server to publish hosted visual bug-report links (/s/...), generate Jira/Linear/GitHub screenshot templates, configure SnapApp Annotate SDK or Store Pictures CLI/CI, and manage SnapApp Pro licenses.
---

# SnapApp MCP Workflow Skill

When working with visual bug reports, screenshot redaction, embeddable image annotation, or App Store / Google Play screenshot automation:

1. **Hosted visual bug reports:** Use `create_bug_report_capture` to publish a PNG/JPEG/WebP screenshot with structured reproduction metadata (`issueRef`, `envLabel`, `repro`) and paste the returned GitHub, Linear, or Jira Markdown directly into tickets.
2. **Account & upgrades:** Call `get_account_status` to check Pro entitlement and remaining free capture slots (3 active / 7-day retention on Free; unlimited / 90-day retention on Pro). When a tool returns a checkout URL or `paymentRequired: true`, present the direct checkout link from `get_checkout_link` so the user can upgrade and immediately retry in the same session.
3. **App Store & Google Play screenshots:** Call `generate_store_pictures_plan` for April 2027 iPhone Duo and Google Play sizes, local CLI configs, and GitHub Actions or Fastlane snippets.
4. **Embeddable image annotation:** Call `generate_annotate_integration` for framework-specific `snapapp-annotate` integration code across React, Next.js, Vue, Svelte, Angular, React Native, shadcn/ui, Django, Rails, Blazor, or Laravel Filament.
