---
layout: ../../layouts/ProjectLayout.astro
title: Dual-booting Windows and Fedora with LUKS (and fixing it when it broke)
date: 2026-12-01
summary: Setting up Windows 11 and an encrypted Fedora KDE install on a ThinkPad, and recovering after Fedora overwrote the shared EFI partition.
tags: [linux, windows, encryption, boot]
---

OUTLINE (rewrite in your own words):

- Hardware: ThinkPad E16 Gen 2 (Ryzen 7 7735HS, 32GB DDR5, dual NVMe).
- Goal: Windows 11 + Fedora KDE side by side, Linux side encrypted with LUKS, GRUB as boot menu.
- What went wrong: Fedora's install overwrote the shared EFI partition and Windows stopped booting.
- How I diagnosed it (symptoms, tools).
- The fix, step by step (commands if you have them).
- What I'd do differently (e.g. separate EFI partitions per drive, backups before installing).
