---
title: Hide posts
description: If you like, Attention takes posts out of your timeline before X draws them. Nothing is hidden until you turn it on.
group: On X
order: 4
---
{% shot "hidden", "The same timeline with distrusted posts hidden. The battery post at the top is gone. An ad for socks is still there.", "The same timeline as on the page about the marks. The battery with 48,000 likes is gone. The ad is still there." %}

## Step by step

{% steps %}
1. Open the side panel and press the gear.
2. Choose {% w "settings.display" %} and go down to {% w "x.ui.filtersTitle" %}.
3. Turn on what you don't want to see.
4. Reload X.
{% endsteps %}

{% shot "filters", "The four switches: Trusted, Mixed, Distrusted, and No evidence.", "" %}

## The four switches

A switch hides a post when the answer about the author **or** the rating of the post matches.

| Switch | Hides |
| --- | --- |
| {% w "x.ui.filter.trusted", { green: 75 } %} | What is green. Useful to see only what is new to you |
| {% w "x.ui.filter.mixed" %} | What is yellow |
| {% w "x.ui.filter.distrusted", { red: 25 } %} | What is red. **Start with this one** |
| {% w "x.ui.filter.none" %} | Authors nobody in your network has said anything about, when nobody has rated the post either |

{% tip %}
{% w "x.ui.filter.none" %} is the strictest. While you trust only a few people, almost everybody is unknown, and your timeline will be nearly empty. Wait until your network has grown.
{% endtip %}

## Good to know

- **Ads are never hidden.** They keep their place and get the same marks as every post.
- **The first posts can still be there.** When you open or reload a page, X shows the first posts before Attention knows the authors. It looks them up and hides them from then on, while you scroll.
- It works in every list of posts: your timeline, profiles with all their tabs, lists, and search results. On the page of a single post, all answers stay.
- **Your own posts always stay.** A repost is hidden because of who wrote it, or because of who shared it.
- After you turn a switch off, reload X to get the posts back.
- There is no list yet of what was hidden, and why. We know that this is missing, because hidden should never mean secret.

{% sees "private" %}
Nobody can see what you hide. Not X, not the author, and not the people who trust you.
{% endsees %}
