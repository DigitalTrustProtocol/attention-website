---
title: "Panel: Nostr user"
description: X lets nobody sign a statement, so every person in Attention has a key that signs for them. This panel shows the key itself.
short: Nostr user
group: The side panel
order: 7
---
{% shot "nostr-user", "The purple panel of the key of Priya Nair: her name, the long public key that starts with npub, Trusted two steps away, and the connected X user.", "" %}

## Do I need this?

Rarely. In nearly every place Attention shows you the X user, because that is who you know. You meet the Nostr user in two cases: when a key has no X account that belongs to it, or when you want to check which key belongs to somebody.

Think of it as a SIM card. You call a person, not the card. But without the card there is no call.

[Nostr](https://nostr.com) is an open network where everybody has a key instead of an account at a company. Attention uses it to send your statements around.

## What is different here

- The name and photo come from Nostr, and can be others than on X. Anyone can choose any name.
- The long text that starts with **npub** is the public key. It is safe to show and to share.
- {% w "panel.connected.onX" %} lists all X accounts that belong to this key.
- {% w "content.dialog.answer" %} is about the key. It counts for every X account that belongs to it.

## Open it

In the panel of an X user, click {% w "panel.connected.onNostr" %} and then the purple side. In the window to trust somebody there is also a link: {% w "content.dialog.openNostrUser" %}.

{% sees "both" %}
The profile of a key and what it has signed are public for everyone. That you looked at it is not.
{% endsees %}
