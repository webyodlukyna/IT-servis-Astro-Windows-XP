---
title: 'How to choose hosting for a small business website'
description: 'Hosting does not have to be expensive, but it has to do what your website needs. What to ask before you order, and which limitation can surprise you.'
date: 2026-10-19
tags:
  - Hosting
  - Advice
  - Operations
draft: false
---

Hosting is the place where a website runs. For a small business website it is not about performance, but about making sure the hosting can do what the site needs and does not surprise you with a limitation that only shows up after deployment.

## What your website needs

A static website (pages that are only displayed) has different needs than a website with a form, and a booking system has different needs again. A static website can be uploaded practically anywhere. As soon as you process something on the server side, the differences begin.

## What to ask before ordering

**PHP and its version.** If the website or form uses PHP, check whether the hosting supports the version you need and whether it can be changed.

**Sending email.** Many hosting providers do not allow sending through the provider's SMTP server from the website, or they restrict it. Ask how emails from a form are supposed to be sent. In practice this often means sending through the hosting's `mail()` function. Also check whether SPF and DKIM records are set up for the domain so the messages do not end up in spam.

**The `.htaccess` file.** If you need redirects or custom rules, the hosting must run on a server that supports this file (Apache). On other servers the rules are written differently.

**HTTPS certificate.** It is the standard today. Most hosting includes it, but verify it and find out whether it renews automatically.

**Backups.** How often they are made, where they are stored and whether you can restore them yourself.

**Access.** Secure file transfer (SFTP), access to the administration and the ability to have your own login credentials.

**Support.** Available in your language and within a reasonable time. You will appreciate it when you have to deal with a fault.

## Price

Cheap hosting can be enough and expensive hosting is not necessarily better. What matters is not the price but what you get for it, and whether the terms change after the first year. Find out how much the hosting costs on renewal, not just on the first order.

## Who the hosting belongs to

The account should be in your name or your company's name, not in the name of the person who built the website. If someone else pays for and manages the hosting, you risk the same trouble as with a domain.

## When shared hosting is not enough

Some tools and applications need their own environment, and shared hosting may not be enough for them. I deal with this question at the design stage, so that you do not end up with a finished website that cannot be deployed.

If you do not know what your website needs, ask whoever built it, or write to me. It can usually be worked out from what the website is supposed to do.
