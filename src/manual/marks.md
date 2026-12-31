---
title: The marks on X
description: Attention adds five small marks to X. They tell you what people you trust think of a person and of a post.
group: On X
order: 1
---
{% shot "timeline", "A timeline on X. The first post is marked Distrusted, two steps away, and has 0.5 stars. The second is marked Trusted, two steps away, and has 5 stars.", "Two posts, two answers. The first one has 48,000 likes." %}

## What each mark means

| Mark | It is about | It says |
| --- | --- | --- |
| **The pill** after the name | the person | The answer in words, and how many steps away it comes from |
| **The line under the name** | the person | The same answer as a line, for when you only skim |
| **The small icon** | the person | Your own answer. Click it to give one |
| **The star** below the post | this one post | The average rating, from 0 to 5 stars |
| **The line at the left side** | this one post | The rating as a color |

Colors are never alone. Green lines are solid, yellow ones are dashed, and red ones are dotted, so you can tell them apart without seeing the colors.

## The words in the pill

| You read | It means |
| --- | --- |
| {% w "content.card.trustedByYou" %} {% w "content.card.distrustedByYou" %} {% w "content.card.neutralByYou" %} | You said so yourself. Your own answer comes before all others |
| {% w "content.resolution.trusted" %} · 2° | Someone you trust trusts this person |
| {% w "content.resolution.mixed" %} · 2° | The people you trust disagree with each other |
| {% w "content.resolution.distrusted" %} · 3° | The nearest people who know this person distrust them. They are two steps away from you |
| No pill | Nobody in your network has said anything. That is not bad, only unknown |

The number with the ° is the **degree**: how many steps it is from you to this person. If you trust Mira and Mira trusts Priya, then Mira is at 1° and Priya at 2°. If your people have different answers, the nearest ones count, because you know them best. For somebody you have answered about yourself, the pill shows no number.

The percentages behind it: 75% trust or more is green, below 25% is red, and everything between is yellow. You can [move these limits](/manual/reach/).

## The icon has its own rule

The icon stays gray as long as you have not given an answer yourself. After that it shows a green check mark or a red exclamation mark. A yellow triangle means that [people you trust have changed their mind](/manual/warnings/).

## Point and click

{% shot "score-card", "The card that opens at the pill: Distrusted, two steps away. Trust 0, Distrust 2. Mira Holt writes: Sells hope, not batteries. Aiko Tan writes: No data, no lab, no name.", "Rest the mouse on the pill, and you see who said it, and why.", "card" %}

| You do | You get |
| --- | --- |
| Rest the mouse on the pill | A small card with the count, and what people wrote |
| Rest the mouse on the star | The same for the post |
| Click the pill | The [panel of the person](/manual/x-user/) |
| Click the icon | The window to [trust or distrust](/manual/trust/) |
| Click the star | The window to [rate the post](/manual/rate/) |
| Click the number at the star, or the left side of the post | The [panel of the post](/manual/x-post/) |
| Rest the mouse on a name or photo | X's own card, with the answer added to it |

## What people wrote

{% shot "star-card", "The card that opens at the star of the battery post: Rated 0.5 stars, 2 ratings. Mira Holt: Misleading, 1 star, The photo is an ordinary power bank. Aiko Tan: Spam, 0 stars, Nine seconds would melt the cable.", "The same at the star: two ratings, and two reasons.", "card" %}

A number tells you what people think. A note tells you why. So the cards show up to three notes, and you don't have to leave the timeline for them.

- **The nearest people come first.** Among those who are equally near, the ones most people trust, and then the newest.
- **The small number after a name** is how near that person is. 1° is somebody you trust yourself. The pill above says 2°, because it is one more step from Mira to the post she rated.
- **Your own answer takes nothing away.** After you have rated or trusted, you still read what the others wrote.
- **Only people who count for you** are in the cards. A stranger's note never gets there.
- **Long notes** from other apps, with more than 144 characters, are left out here. {% w "content.notes.seeAll" %} opens the panel, and there you find everything.

When nobody wrote a note, you see the people and their answers without one.

## Where you see them

On the timeline, on profiles, in search results, in lists, and on the page of a single post. In narrow places such as “Who to follow” there is only room for the line and the degree. On a profile, the marks stand beside the large name:

{% shot "profile", "The profile of Tomas Vidal. Beside the name is the pill Trusted, two steps away.", "" %}

Ads have the same marks as every other post. Attention stays out of your direct messages. The list of notifications and posts that are quoted inside another post have no marks yet.

{% sees "private" %}
The marks are drawn in your own browser. Other people on X see none of them, and nobody learns which posts you looked at.
{% endsees %}

Too many marks for your taste? Each one has a switch of its own under [Display](/manual/display/).
