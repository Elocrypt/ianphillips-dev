---
layout: ../../layouts/ProjectLayout.astro
title: Rebuilding my domains on Cloudflare (and finding a stale DNS record)
date: 2026-12-06
summary: Moving two domains to a fresh Cloudflare account, turning on DNSSEC and email routing, and discovering my old site was pointing at someone else's server.
tags: [dns, cloudflare, email, security]
---

I own two domains: `ianphillips.dev` for professional stuff and `elo.observer` for my online persona. Both are registered at Namecheap. One had never been set up, and the other was on an old Cloudflare account pointing at a personal site I'd stopped maintaining. I wanted both managed in one place, locked down, and ready for a new site.

## The setup

- **DNS on Cloudflare.** Added both domains to a fresh Cloudflare account (with 2FA), cleared out Namecheap's default parking and forwarding records, and switched the nameservers at Namecheap.
- **DNSSEC.** Enabled it in Cloudflare and added the DS record at the registrar, so resolvers can verify my DNS answers haven't been tampered with. The one gotcha: DNSSEC has to be off at the registrar *before* changing nameservers, or the domain stops resolving.
- **HTTPS everywhere.** Always Use HTTPS on both domains. `.dev` is on the HSTS preload list, so browsers enforce HTTPS for it anyway.
- **Email routing.** `ian@ianphillips.dev` and `elo@elo.observer` forward to a single Proton Mail inbox through Cloudflare Email Routing. Cloudflare added the MX and SPF records automatically. Owning the address means I can change mail providers later without updating a single account.

## The interesting part

Before removing `elo.observer` from the old Cloudflare account, I checked its analytics. It showed around 70,000 requests over the past month, which made no sense for a site I hadn't touched in ages.

The DNS records pointed at an IP from my old Oracle Cloud server. When I checked my Oracle tenancy, there was no instance. Oracle had reclaimed it at some point, and the IP had been reassigned to another customer. My domain was quietly sending visitors to a stranger's server.

The request logs made it worse. The single biggest source of traffic was that same IP, requesting paths like `/wp-config.php` and other common webshell names. Whoever holds the IP now was running vulnerability scans, including against my domain. Cloudflare's managed WAF rules caught some of the WordPress probes coming from other scanners, but the domain itself was still vouching for a server I didn't control.

Removing the old zone fixed it. The takeaway for me: **when you tear down a server, tear down its DNS records too.** A dangling record pointing at a recycled cloud IP is a real subdomain-takeover risk, and nothing alerts you to it unless you go looking.

## What's next

This site is built with [Astro](https://astro.build) and deployed to Cloudflare. Next up is the persona site on `elo.observer`: a mod hub and a status page for the game servers I host.
