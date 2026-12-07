---
layout: ../../layouts/ProjectLayout.astro
title: Hosting game servers for friends from my desktop
date: 2026-12-06
summary: Years of running modded game servers on my own hardware with AMP, getting players connected without port forwarding, and what broke along the way.
tags: [hosting, windows, networking, backups]
---

I've been hosting game servers for friends, family, and people I've met online for years. The list so far: 7 Days to Die, Core Keeper, Craftopia, a lot of modded Minecraft, Palworld, Project Zomboid, Risk of Rain 2, SPT (Single Player Tarkov, running co-op through FIKA), Valheim, and Vintage Story.

## Why self-host

Mostly because my hardware could handle it. Running servers myself gives me full control over everything (versions, mods, configs, backups) at no extra cost.

The exception is when a server needs to support a bigger player base. My desktop is a workstation that I also use every day, so it can only carry so many players. For a couple of larger public Minecraft servers, I rented hosting from Bloom.host instead.

## The setup

- **Hardware:** my main desktop (Intel i5-11600K, 128GB RAM). It's on 24/7 anyway. I usually run one server at a time, but it could handle two or three heavily modded Minecraft servers without affecting my own use. The CPU is the bottleneck.
- **Panel:** [AMP by CubeCoders](https://cubecoders.com/AMP). I used and liked Pterodactyl before, but switched to AMP about two years ago. It's cheap, runs entirely on my own hardware, handles as many instances as I want, and is easy to set up and maintain.
- **Storage:** all server data lives on a dedicated drive, separate from the OS.

## Getting people connected without port forwarding

Early on I could port forward, and that worked well. Then I lost access to the router (the household internet runs through an ISP gateway I can't configure), and I had to find another way.

1. **Hamachi:** worked, but slow, unreliable, and not great on security.
2. **Radmin VPN:** better, but still unreliable.
3. **ZeroTier:** what I use now. It creates a private network that only invited people can join, it's easy to set up and manage, and it's been solid.

The catch with ZeroTier is that every player has to install it. I walk friends through setup step by step, over screenshare if needed, and that has made it a non-issue.

Next I'm adding [playit.gg](https://playit.gg), which relays traffic to my PC so players can connect with a normal address and install nothing. The tradeoff is that the server becomes publicly reachable, so it needs a whitelist or password, where ZeroTier is private by default.

## What went wrong (and what I learned)

- **Out-of-memory crashes.** Early on, servers kept crashing because I hadn't allocated them enough RAM. Easy fix once I knew that was a setting.
- **Mod compatibility.** Modded servers are a lot of work: checking that every mod supports the game version and that mods don't conflict with each other. More than once, an update to one mod broke the whole server.
- **Project Zomboid's mod updates.** The server needed a scheduled restart every 12 hours, and on each restart it auto-updated its mods. Players had no way of knowing their mods were now out of date, so they'd fail to connect with no idea why. I set up a Discord webhook that posted when mods updated and which ones, so people knew what to update. It helped, but the constant friction eventually pushed players away. It's a good example of a technical problem becoming a people problem.
- **Blowing up our own world.** I once destroyed a big chunk of a shared Minecraft world by mistake, and restored it from a backup.

## Backups

AMP runs scheduled backups and rotates out the old ones. My usual setup keeps:

- one clean base backup from before any mods are added, and
- four rolling restore points over time.

I've restored from these both for my own mistake above and after a mod update broke a server. Backups only count if you've actually restored from them, and I have.

## Helping run other people's servers

Beyond my own servers, I've volunteered to help manage and develop for other people's game servers, connecting over RDP or through their web panels.

The biggest was [TopGs (The Old People's Gaming Server)](https://servers.vintagestory.at/s/1026), a Vintage Story community server I helped run on and off from late 2024 into early 2026, about ten months of active work across two stretches. It regularly had 20 to 30 players online, with peaks around 40. I worked on mods and configuration, troubleshooting, and the infrastructure itself: which host to go with, what hardware to get, and which tools to use. I stepped back from it earlier this year to focus on college, and the server is still running.

Years earlier, around 2010, I spent about a month helping manage a RuneScape private server and developing custom items for it.

## Security

- My desktop sits on my own network behind a GL.iNet Flint 2 router, separate from the household network, with encrypted DNS handled at the router.
- I'm the only one with access to the AMP panel, and it's not exposed to the internet.
- Servers are reachable only through ZeroTier unless they're meant to be public.
- Whitelists go on when a server is public, in development, or when I need to control who's on.
- Server and panel credentials are stored in Bitwarden.

## What's next

- Set up playit.gg for one server and compare it to ZeroTier in practice.
- Build a status page on [elo.observer](https://elo.observer) showing which servers are online.
- Build my own modded Minecraft pack for friends and family. Premade modpacks tend to be unbalanced, buggy, and heavy on performance, so I'd rather pick and tune the mods myself.
- Plan a desktop upgrade. The CPU is the bottleneck, but a new CPU means a new motherboard, which means moving from DDR4 to DDR5 and replacing 128GB of RAM that's less than a year old. So it's a full platform upgrade, not a quick swap, and worth planning properly.
- Maybe bring Project Zomboid back, if its mod handling has improved.
