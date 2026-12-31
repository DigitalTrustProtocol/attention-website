---
title: Rate a post
description: Trust is about people. The star is about one single post, because even good people write a bad one sometimes.
group: On X
order: 3
---
{% shot "rating", "The window to rate a post. At the top is what Jonas Brandt wrote: I saw the stones myself. Below: a field for a note, five stars, and six words with their number of stars, from Insightful to Spam.", "" %}

## Step by step

{% steps %}
1. Rest the mouse on the star below a post. If people near you have rated it, you see what they wrote.
2. Click the star.
3. If you like, write a short note first. It is not a reply on X, and the author is not told.
4. Click one to five stars, or one of the six words. That is all, the window closes.
{% endsteps %}

## The six words

A word is quicker than thinking about a number. Each one stands for a number of stars.

| {{ "content.rating.claimsGood" | word }} | Stars | {{ "content.rating.claimsBad" | word }} | Stars |
| --- | --- | --- | --- |
| {% w "content.rating.labelInsightful" %} | 5 stars | {% w "content.rating.labelAiSlop" %} | 2 stars |
| {% w "content.rating.labelGenuine" %} | 4 stars | {% w "content.rating.labelMisleading" %} | 1 star |
| {% w "content.rating.labelFunny" %} | 3 stars | {% w "content.rating.labelSpam" %} | 0 stars |

## What you see

The number beside the star is the average from the nearest people who rated the post. Once you rate it yourself, it shows your own rating.

{% shot "star-card-own", "The card at the star after your own rating: Rated by you, 1 star. First comes your own note, and below it are still those of Mira Holt and Aiko Tan.", "Your own rating comes first. What the others wrote stays below it.", "card" %}

Everything from 3.75 stars is green, everything below 1.25 is red, and the rest is yellow.

A star without a number means that nobody in your network has rated the post. With a small network that is almost every post. The more people you trust who rate, the more it tells you.

## Change it or take it back

Click the star again. Choose something else, or press {% w "content.rating.clear" %}.

{% tip %}
**A rating never gives anybody influence.** Somebody can have a hundred five-star posts, and still nobody hears what they think of others until somebody trusts them.
{% endtip %}

{% sees "both" %}
Your rating, the word, and your note are public, together with your key, the number of the post, and the account that wrote it. The text of the post is not in there. It stays in your browser.
{% endsees %}
