---
title: 'Emails ending up in spam: SPF, DKIM and DMARC in plain English'
description: 'Why your messages do not arrive or end up in spam, what the three abbreviations in DNS mean and how to quickly check your setup.'
date: 2026-11-27
tags:
  - Email
  - DNS
  - Advice
draft: false
---

You send an email from a company address and the recipient cannot find it? Or it ends up in spam? The most common cause is in the domain setup, not in the message itself.

## Why recipients care

The server that receives a message wants to verify that it was really sent by someone who has the right to send it. Fraudsters can sign a message with somebody else's address, which is why three things are checked.

## SPF: who is allowed to send

SPF is a record in your domain's DNS with a list of servers that may send mail on your behalf. A common mistake is that a service the mail goes out through (a newsletter, an invoicing system) is missing, or that there is more than one SPF record in DNS. Only one is allowed.

## DKIM: signing the message

DKIM is a digital signature that marks the message when it is sent. The public key for verification is published in DNS. It is usually switched on at your mail provider, and you add a record to DNS that the provider generates for you.

## DMARC: what to do on failure

DMARC tells the recipient how to treat a message that fails SPF or DKIM and where to send reports. A safe start is the `none` mode, which only monitors. Once you have verified that all legitimate mail passes, you can move to a stricter policy.

## How to check it

Send a message to another address, for example a Gmail one, and choose to show the original message. You will see the SPF, DKIM and DMARC results (pass or fail). If something fails, you know which part to fix.

## Other possible causes

- a full mailbox, yours or the recipient's,
- suspicious message content or too many links,
- a sending address that the mail provider has blocked,
- a fresh DNS change, which can take several hours to spread.

## When to get in touch

If the results show an error and you do not know where to put the record, or mail goes missing even after the fix, it is time to check the whole domain. I will review the setup and fix what does not fit.

Need advice? [Write to me](/#contact), I help with DNS and email remotely too.
