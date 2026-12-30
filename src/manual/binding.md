---
title: "Panel: Binding"
description: Does this X account really belong to this key? The answer decides whose word you hear when you trust somebody.
short: Binding
group: The side panel
order: 9
---
{% shot "binding-verified", "The panel asks: Do this X user and this Nostr user belong to the same person? Mira Holt on both sides, marked Verified, Confirmed by both sides.", "" %}

## Why it matters

You trust Mira on X. But X cannot sign what Mira says, so Attention has to know which key is hers. If somebody could just claim to be Mira, you would follow a stranger. A **binding** is the link between an account and a key.

## How sure is it?

| You read | It means | Followed? |
| --- | --- | --- |
| {% w "panel.binding.verified" %} | The X bio names the key, **and** the key names the X account. Whoever has the account also has the key | Yes |
| {% w "panel.binding.confirmedByYou" %} | You said so yourself | Yes |
| {% w "panel.binding.count", { count: 2 } %} | People in your network say so | Yes, unless you are stricter |
| {% w "panel.binding.fromBio" %} | Only the X bio names the key. Anyone can write any key in a bio | No |
| {% w "panel.binding.notConnected" %} | No key is known. You can still trust the account, but you will not hear what they think of others | |

How strict Attention should be is [your choice](/manual/reach/#from-an-x-account-to-its-key). Verified says **who** is speaking. It does not say that they are right.

## When you know better

{% shot "binding", "The panel for Tomas Vidal: Confirmed by 2. The X bio does not name the key. Buttons: Confirm this pair, and Choose another Nostr user.", "Tomas has no key in his bio. Jonas knows him and has confirmed the pair." %}

{% steps %}
1. Open the panel of the X user and click {% w "panel.connected.onNostr" %}.
2. Is it right? Press {% w "panel.binding.bind" %}. That helps everybody who trusts you.
3. Is it wrong? Press {% w "panel.binding.pickSigner" %}, and search by name or paste an npub. Nothing is published before you confirm.
4. Does the account have no key at all? Press {% w "panel.binding.remove" %}.
{% endsteps %}

Your own word beats everybody else's, even a verified pair, as long as it is newer than theirs. {% w "panel.binding.cancel" %} takes it back.

Below, {% w "panel.binding.saidBy" %} lists who stands behind this pair, and {% w "panel.binding.others" %} shows what else has been claimed.

{% sees "public" %}
A confirmation is a signed public statement: your key says that this account and that key belong together. It is not trust, and says nothing about whether they are good.
{% endsees %}

To connect your **own** account, see [Connect your X account](/manual/connect/).
