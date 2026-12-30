---
title: "Panel: X user"
description: Everything your network knows about an account on X, and how the answer reached you.
short: X user
group: The side panel
order: 6
---
{% shot "x-user", "The panel of Priya Nair: Trusted, two steps away. Below are the connected Nostr user, marked Verified, and the statements of Aiko Tan and Mira Holt.", "" %}

## Open it

Click the pill after a name on X, or any round photo in the panel.

## What you see, from the top

1. **The person**, as on X.
2. **The answer.** The same pill as on X. {% w "content.card.noConnection" %} means that nobody in your network has said anything.
3. {% w "panel.path" %} and {% w "panel.graph" %} open [a picture of how the answer came about](/manual/path-and-graph/).
4. {% w "content.dialog.answer" %} opens the window for [your own answer](/manual/trust/).
5. {% w "panel.connected.onNostr" %}: the key that belongs to this account, and how sure that is. Click it to [see why, or to correct it](/manual/binding/).
6. **The statements**: who said what.

## The statements

{% w "panel.statementScan.trusted" %} lists what others say about this person. {% w "panel.statementScan.trusts" %} turns it around: what this person says about others. That only works when their key is known, because an X account alone cannot sign anything.

You can search the list by name, and show only {% w "panel.statementScan.trust" %}, {% w "panel.statementScan.neutral" %}, or {% w "panel.statementScan.distrust" %}. The percentage at the right is about the one who speaks: how much your network trusts *them*. A note in italics is their reason, in their own words.

{% tip %}
Read the reasons, not only the count. “Knows his maps” and “funny” are both trust, but they don't help you with the same question.
{% endtip %}

## When nobody knows the person

{% shot "nobody", "The panel of Ned Ashby: No connection, no Nostr user connected yet, and no statements.", "" %}

This is what you see most of the time in the beginning. It says nothing bad about Ned. If you know him, you can be the first.

{% sees "private" %}
Looking is private. Only your own answer is public, once you give it.
{% endsees %}
