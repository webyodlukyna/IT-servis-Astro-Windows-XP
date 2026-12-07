---
title: 'Docker on a home server: what it is for and what to watch out for'
description: 'Docker packs applications into closed containers. What that means in practice, how not to lose data and when it makes no sense for a home server.'
date: 2026-11-27
tags:
  - Docker
  - Server
  - Advice
draft: false
---

Do you want to run several services on a home server, such as a cloud, a password manager or monitoring, without them getting in each other's way? That is exactly what Docker is for.

## What it is

Docker runs applications in separate containers. A container holds the application and everything it needs to run, so it does not interfere with the rest of the system. One service can be stopped, updated or deleted without affecting the others.

## Docker Compose

Instead of long commands, you describe the services in a single file and start them with one command, for example `docker compose up -d`. The file also works as documentation. A year from now you will not have to guess how you set things up back then.

## Data lives elsewhere than the application

The most common mistake: data stored inside a container disappears when the container is deleted or recreated. Important data belongs in so-called volumes or in a folder on the server's disk.

So always back up two things: the data volumes and the file that describes the services.

## Updates

You pull the new version and recreate the container, for example `docker compose pull` followed by `docker compose up -d`. Do it regularly, but after a backup. An update can change how the application behaves.

## Security

- Do not expose ports to the internet unless you really need to.
- Do not store passwords directly in the services file, use a separate file with variables.
- Do not give containers more privileges than they need.

## When it makes no sense

If you run one simple service and do not want to look after it, a direct installation or a ready-made solution on a NAS may be more convenient. Docker pays off when services start to pile up.

## When to get in touch

I can help with designing the server, deploying services, backups and with moving an existing installation into Docker.

Not sure what to do? [Write to me](/#contact), I help with Docker and home servers both on site and remotely.
