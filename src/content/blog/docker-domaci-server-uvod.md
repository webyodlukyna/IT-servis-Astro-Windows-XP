---
title: 'Docker na domácím serveru: k čemu je a na co dát pozor'
description: 'Docker balí aplikace do uzavřených kontejnerů. Co to znamená v praxi, jak nepřijít o data a kdy to pro domácí server nemá smysl.'
date: 2026-11-27
tags:
  - Docker
  - Server
  - Poradna
draft: false
---

Chcete na domácím serveru provozovat víc služeb, třeba cloud, správce hesel nebo monitoring, a nechcete, aby se navzájem rušily? Právě na to je Docker.

## Co to je

Docker spouští aplikace v oddělených kontejnerech. Kontejner obsahuje aplikaci i vše, co potřebuje ke spuštění, takže nezasahuje do zbytku systému. Jedna služba se dá bez dopadu na ostatní zastavit, aktualizovat nebo smazat.

## Docker Compose

Místo dlouhých příkazů popíšete služby v jednom souboru a spustíte je jedním příkazem, například `docker compose up -d`. Soubor navíc slouží jako dokumentace. Za rok nebudete hádat, jak jste to tehdy nastavili.

## Data jsou jinde než aplikace

Nejčastější chyba: data uložená uvnitř kontejneru zmizí, když se kontejner smaže nebo znovu vytvoří. Důležitá data patří do takzvaných svazků (volumes) nebo do složky na disku serveru.

Zálohujte proto vždy dvě věci: datové svazky a soubor se zápisem služeb.

## Aktualizace

Novou verzi stáhnete a kontejner vytvoříte znovu, třeba `docker compose pull` a následně `docker compose up -d`. Dělejte to pravidelně, ale po záloze. Aktualizace může změnit chování aplikace.

## Bezpečnost

- Nevystavujte porty do internetu, pokud to nutně nepotřebujete.
- Hesla neukládejte přímo do souboru se službami, použijte oddělený soubor s proměnnými.
- Kontejnerům nedávejte víc práv, než potřebují.

## Kdy to nemá smysl

Pokud provozujete jednu jednoduchou službu a nechcete se o ni starat, může být přímá instalace nebo hotové řešení na NAS pohodlnější. Docker se vyplatí, když služeb přibývá.

## Kdy se ozvat

Pomůžu s návrhem serveru, nasazením služeb, zálohami i s převodem existující instalace do Dockeru.

Nevíte si rady? [Napište mi](/#kontakt), s Dockerem a domácími servery pomáhám osobně i na dálku.
