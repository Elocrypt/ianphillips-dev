---
layout: ../../layouts/ProjectLayout.astro
title: Running my own network behind an ISP gateway I can't touch
date: 2026-12-01
summary: Putting a GL.iNet Flint 2 behind a locked-down Xfinity gateway to get my own network, encrypted DNS, and control over my setup.
tags: [networking, homelab, openwrt, dns]
---

OUTLINE (rewrite in your own words):

- The constraint: household internet is an Xfinity gateway I have no admin access to, and that won't change.
- Goal: my own network segment, separate from the family network, with settings I control.
- Hardware: GL.iNet Flint 2 (GL-MT6000), bought Nov 2026, set up Dec 2026. Desktop connects by Ethernet.
- What I configured: network-wide encrypted DNS via Cloudflare, set Windows adapter DNS back to automatic so the router handles it.
- Earlier problem: IPv6/IPv4 DNS conflict before the router (how I found it, how I fixed it).
- Double NAT: what it means here and how it affects game hosting (why I use ZeroTier / playit instead of port forwarding).
- What I'd do next.
