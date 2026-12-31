---
title: How far trust reaches
description: You trust Mira, Mira trusts Priya, Priya trusts Omar. Where does it stop? You decide.
group: Your network
order: 15
---
{% shot "reach", "The page Graph in the settings: Max degree 4, the two limits at 25 and 75 percent, and the choice how to follow X users.", "" %}

Open the gear and choose {% w "settings.graph" %}. If you are new here, leave everything as it is. These are good values to start with.

## How many steps

{% w "settings.graph.degree" %} is the number of steps Attention goes from you. It starts at **4** and can be 1 to 7.

| Degree | You get answers about |
| --- | --- |
| 1 | Only those you have answered about yourself |
| 2 | Also those your people have answered about |
| 3 | Also those *their* people have answered about |
| 4 and more | One step further each time |

More steps give more answers, from people you know less and less. The nearest answer always wins, so a distant voice never drowns out a close one.

The number counts for people, posts, and notes alike. If you raise it, Attention fetches what is missing by itself, and that can take a moment. If you lower it, X shows less at once.

## Green, yellow, red

{% w "settings.graph.followTrust" %} has two limits. From **75%** trust it is green, below **25%** it is red, and between them it is yellow. The same limits color the ratings, and they decide what [is hidden](/manual/hide/).

The upper limit does one more thing: **only green people lead you further.** If your friends disagree about somebody, you see that, but you don't get that person's advice.

## From an X account to its key

When you trust an X account, Attention needs that person's key to hear what they say. {% w "settings.graph.bindingFollow" %} sets how sure it has to be. Each choice includes the ones before it.

1. {{ "settings.graph.bindingFollow.confirmed" | word }}
2. {{ "settings.graph.bindingFollow.own" | word }}
3. **{{ "settings.graph.bindingFollow.network" | word }}**
4. {{ "settings.graph.bindingFollow.bio" | word }}

The last one is called unsafe for a reason: anyone can write somebody else's key in their bio. [What the four mean](/manual/binding/).

## When it gets slow

{% w "settings.graph.autoLower" %} is on from the start. If looking people up takes too long on your computer, Attention takes one step off by itself, so that X stays quick.

{% sees "private" %}
These settings are only for you. They change what you see, not what others see.
{% endsees %}
