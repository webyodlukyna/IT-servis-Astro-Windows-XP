---
title: 'Jak vybrat hosting pro malý firemní web'
description: 'Hosting nemusí být drahý, ale musí umět to, co váš web potřebuje. Na co se zeptat, než ho objednáte, a které omezení vás může překvapit.'
date: 2026-10-19
tags:
  - Hosting
  - Poradna
  - Provoz
draft: false
---

Hosting je místo, kde web běží. U malého firemního webu nejde o výkon, ale o to, aby
hosting uměl, co web potřebuje, a nepřekvapil omezením, které se projeví až po nasazení.

## Co váš web potřebuje

Jiné nároky má statický web (stránky, které se jen zobrazují), jiné web s formulářem a
jiné rezervační systém. Statický web se dá nahrát prakticky kamkoli. Jakmile něco
zpracováváte na straně serveru, začínají rozdíly.

## Na co se zeptat před objednávkou

**PHP a jeho verze.** Pokud web nebo formulář používá PHP, ověřte, jestli hosting podporuje
verzi, kterou potřebujete, a jestli ji lze měnit.

**Odesílání e-mailů.** Mnoho hostingů neumožňuje z webu odesílat přes SMTP server
poskytovatele nebo ho omezuje. Zeptejte se, jak se mají odesílat e-maily z formuláře. V
praxi to často znamená odesílání přes funkci `mail()` hostingu. Ověřte také, jestli jsou
u domény nastavené záznamy SPF a DKIM, aby zprávy nekončily ve spamu.

**Soubor `.htaccess`.** Pokud potřebujete přesměrování nebo vlastní pravidla, musí hosting
běžet na serveru, který tento soubor podporuje (Apache). Na jiných serverech se zapisují
jinak.

**Certifikát HTTPS.** Dnes je standardem. U většiny hostingů bývá součástí, ale ověřte to
a zjistěte, jestli se obnovuje automaticky.

**Zálohy.** Jak často se dělají, kde jsou uložené a jestli je můžete obnovit sami.

**Přístup.** Bezpečný přenos souborů (SFTP), přístup do administrace a možnost mít
vlastní přihlašovací údaje.

**Podpora.** Dostupná v češtině a v rozumné době. Až budete řešit závadu, oceníte to.

## Cena

Levný hosting může stačit a drahý nemusí být lepší. Rozhodující není cena, ale to, co
dostanete za ni, a jestli se nemění podmínky po prvním roce. Zjistěte, kolik hosting stojí
při prodloužení, ne jen při první objednávce.

## Komu hosting patří

Účet by měl být na vás nebo na vaši firmu, ne na tvůrce webu. Pokud hosting platí a spravuje
někdo jiný, hrozí stejné potíže jako s doménou. O tom píšu v poradně o doméně, hostingu a
přístupech.

## Když sdílený hosting nestačí

Některé nástroje a aplikace vyžadují vlastní prostředí, a pro ně nemusí sdílený hosting
stačit. Tuto otázku řeším už při návrhu webu, aby se vám nestalo, že hotový web nelze
nasadit.

Pokud nevíte, co váš web potřebuje, zeptejte se tvůrce, nebo mi napište. Většinou se to dá
zjistit z toho, co má web umět.
