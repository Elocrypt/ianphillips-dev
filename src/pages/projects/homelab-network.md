---
layout: ../../layouts/ProjectLayout.astro
title: Running my own network behind an ISP gateway I can't touch
date: 2026-12-07
summary: Putting a GL.iNet Flint 2 behind a locked-down Xfinity gateway to get my own network, encrypted DNS, and control over my setup.
tags: [networking, homelab, openwrt, dns]
---

The internet in my house comes through an Xfinity gateway. I don't own the account, I don't have the admin login, and that isn't going to change. For years that meant I had no say over my own network: no port forwarding, no router-level settings, and my machines sitting on the same network as every other device in the house.

In December I fixed most of that by adding a router of my own.

## The constraint

Everything I can't change:

- The gateway's settings, including DNS, firewall rules, and port forwarding.
- Which devices share the household network.
- Anything that needs the Xfinity account or app.

What I can change is everything plugged in after the gateway.

## The hardware

I went with a GL.iNet Flint 2 (GL-MT6000). It runs OpenWrt underneath, with GL.iNet's simpler admin panel on top, so the common settings are easy and there's room to go deeper later. It also has Wi-Fi 6 and plenty of headroom for a wired gigabit connection.

It connects to the gateway by Ethernet, and my desktop connects to the Flint 2.

## What I set up

- **The basics first.** Changed the admin password and updated the firmware before anything else.
- **My own network.** Devices behind the Flint 2 sit on their own subnet, wired or on its own Wi-Fi network. The Flint 2 does its own NAT and firewall, so devices on the household network can't start connections to mine.
- **Encrypted DNS at the router.** By default, DNS lookups go to the ISP's servers in plain text, so the ISP can see every domain you visit. The Flint 2 sends all lookups to Cloudflare using DNS over HTTPS instead, so they're encrypted on the way out.
- **Device DNS back to automatic.** Before the router, I had Cloudflare DNS set by hand on my desktop's network adapter. Now Windows gets DNS from the router like any other device, so everything behind the Flint 2 is covered without setting each device up.

## Double NAT, and why I don't port forward

My traffic now goes through two routers that each do NAT: the Flint 2, then the Xfinity gateway. That's called double NAT.

For normal browsing it doesn't matter, because connections start from my side and the replies find their way back. It matters for hosting. To let a player connect to a game server on my desktop, the incoming connection would have to be forwarded at both routers, and I can only configure one of them.

So I don't port forward at all. [ZeroTier](https://www.zerotier.com) and [playit.gg](https://playit.gg) both work because my desktop makes the outgoing connection first, and players reach me through that. More on that in [Self-hosting game servers on my own hardware](/projects/game-servers).

## What's next

- **playit.gg for a real server.** Once I build a custom modded Minecraft server for my brother and his friends, it'll be the first one running through playit.gg instead of ZeroTier.
- **A WireGuard tunnel through a VPS.** The idea is to run a small cloud server with a public IP and connect my desktop to it over WireGuard. Players would connect to the VPS, and it would forward traffic down the tunnel to me. That gets around the double NAT without touching the gateway, gives me full control over what's exposed, and is good hands-on practice with VPNs and firewall rules. The tradeoff is a little extra latency for players, since their traffic takes a detour through the VPS.
- **My own internet connection.** Further out, I'd like my own line through Ziply Fiber. With a connection I actually control, the double NAT problem goes away entirely.
