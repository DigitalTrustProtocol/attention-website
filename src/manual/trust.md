---
title: Trust or distrust somebody
description: This is the heart of Attention. You say whose judgment counts for you, and from then on you also hear what they think.
short: Trust or distrust
group: On X
order: 2
---
{% shot "dialog", "The window for Priya Nair. At the top is what Mira Holt wrote about her: Checks the source before she posts. Below: a field for an optional note, the box Delegate, and the buttons Trust, Neutral, and Distrust.", "" %}

## Step by step

{% steps %}
1. Click the small icon after a name on X. In the side panel, press {% w "content.dialog.answer" %} At the top you read what [people near you wrote](/manual/marks/#what-people-wrote).
2. If you like, write why. The note has room for 144 characters, and it is public.
3. Press {% w "content.card.trust" %}, {% w "content.card.neutral" %}, or {% w "content.card.distrust" %}. That is your answer, and it counts at once.
{% endsteps %}

## What the three answers do

| Answer | When | What happens |
| --- | --- | --- |
| {% w "content.card.trust" %} | You would take advice from this person | What they say about others now reaches you too |
| {% w "content.card.neutral" %} | You know the person, but you don't want to say either | Your note is kept. It leads nowhere |
| {% w "content.card.distrust" %} | You want to warn others | People who trust you see it. Attention no longer listens to this person, even when somebody you trust still does |

{% tip %}
**Trust is not the same as liking somebody.** Ask yourself: if this person says “skip it”, would I skip it? You can enjoy a comedian and still not take their word on batteries.
{% endtip %}

## The box “Delegate”

{% w "content.dialog.delegate" %} is on from the start. It means that you also follow the people this person trusts. Take the tick away, and it stops with this one person: you say that they are fine, but you don't use their advice.

## Change your mind

Open the same window again. The button in the panel is now called {% w "content.dialog.changeAnswer" %} Choose another answer, or press {% w "content.card.delete" %} to take it back.

Attention waits three seconds before it publishes. If you change your mind in that time, only your last choice goes out. You can [make that time longer](/manual/outbox/).

## One person, one trust

Many people have an X account and a [Nostr key that belongs to it](/manual/binding/). For Attention they are one person, so you only answer once. When the key is known, your answer is about the key, and it shows on every X account of that person.

{% sees "public" %}
Everybody can see that your key trusts or distrusts this person, together with your note. It is signed, so nobody can change it or make one up in your name. You can take it back, but others may have kept a copy.
{% endsees %}
