---
title: 'E-maily končí ve spamu: SPF, DKIM a DMARC lidsky'
description: 'Proč vaše zprávy nedorazí nebo skončí ve spamu, co znamenají tři zkratky v DNS a jak si nastavení rychle zkontrolovat.'
date: 2026-11-27
tags:
  - E-mail
  - DNS
  - Poradna
draft: false
---

Posíláte e-mail z firemní adresy a příjemce ho nenajde? Nebo končí ve spamu? Nejčastější příčina je v nastavení domény, ne v samotné zprávě.

## Proč to příjemci řeší

Server, který zprávu přijímá, si chce ověřit, že ji skutečně poslal někdo, kdo k tomu má právo. Podvodníci umí podepsat zprávu cizí adresou, proto se kontroluje tři věci.

## SPF: kdo smí posílat

SPF je záznam v DNS vaší domény se seznamem serverů, které smí posílat poštu vaším jménem. Častá chyba je, že chybí služba, přes kterou pošta odchází (newsletter, fakturační systém), nebo že je v DNS záznamů SPF víc. Platit smí jen jeden.

## DKIM: podpis zprávy

DKIM je digitální podpis, kterým se zpráva při odeslání označí. Veřejný klíč k ověření je zveřejněný v DNS. Zapíná se obvykle u poskytovatele pošty a do DNS se vloží záznam, který vám poskytovatel vygeneruje.

## DMARC: co dělat při neúspěchu

DMARC říká příjemci, jak naložit se zprávou, která SPF nebo DKIM neprojde, a kam posílat hlášení. Bezpečný začátek je režim `none`, který jen sleduje. Až když ověříte, že všechna legitimní pošta prochází, lze přejít na přísnější pravidlo.

## Jak si to zkontrolovat

Pošlete zprávu na jinou adresu, třeba do Gmailu, a u zprávy zvolte zobrazení původu. Uvidíte výsledky SPF, DKIM a DMARC (pass nebo fail). Pokud něco neprojde, víte, kterou část řešit.

## Další možné příčiny

- plná schránka příjemce nebo vaše,
- podezřelý obsah zprávy nebo příliš mnoho odkazů,
- odesílací adresa, kterou poskytovatel pošty zablokoval,
- čerstvá změna DNS, která se může šířit i několik hodin.

## Kdy se ozvat

Pokud výsledky ukazují chybu a nevíte, kam záznam vložit, nebo se pošta ztrácí i po opravě, je čas na kontrolu celé domény. Zkontroluji nastavení a opravím, co nesedí.

Potřebujete poradit? [Napište mi](/#kontakt), s DNS a e-maily pomáhám i na dálku.
