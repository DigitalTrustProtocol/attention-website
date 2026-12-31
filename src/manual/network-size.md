---
title: Network size and synchronizing
description: How Attention fetches what your people say, how often, and how much of it is kept.
group: Your network
order: 16
---
Open the gear and choose {% w "settings.dataSync" %}. You can use Attention for a year without ever coming here.

## The size of your network

{% shot "network-size", "Size of your network: most people 2000, most claims 50000. You have everybody found so far, and below it stands how many people and claims that is.", "" %}

A network grows quickly. If everybody trusts fifty people, four steps are already more than a computer can hold. So there are two limits:

| Limit | At the start | Possible |
| --- | --- | --- |
| {% w "settings.dataSync.networkSize.people" %} | 2,000 | 100 to 5,000 |
| {% w "settings.dataSync.networkSize.claims" %} | 50,000 | 1,000 to 250,000 |

A **claim** is one statement: one trust, one rating, one confirmation. Everybody you trust yourself is always included. After them, the nearest people come first. Below the fields you read how many you have, and whether a limit was reached.

Higher numbers need more memory, and Attention starts more slowly.

**Only what can count is fetched.** With {% w "settings.graph.degree" %} at 4, you get answers *about* people four steps away. What those people say themselves would be a fifth step, so it stays where it is. Of them Attention only asks which X account is theirs.

## How it fetches

{% shot "sync", "The page Data Synchronization with the synchronization mode, the wait before publishing, page update, background refresh, and a button Sync now.", "" %}

| Setting | What it does |
| --- | --- |
| {% w "settings.dataSync.strategy" %} | {{ "settings.dataSync.strategy.interval" | word }} is connected while X is on your screen, and looks in from time to time otherwise. {{ "settings.dataSync.strategy.continuous" | word }} never sleeps. {{ "settings.dataSync.strategy.subscribeAll" | word }} listens to everybody, and needs the most |
| {% w "settings.dataSync.publishDelay" %} | How long you can [change your mind](/manual/outbox/) |
| {% w "settings.dataSync.timelineRefresh" %} | How long the marks on X wait before they change while news comes in. 5 seconds at the start |
| {% w "settings.dataSync.refresh" %} | How often Attention looks in when X is not on your screen. Every 15 minutes at the start |
| {% w "settings.dataSync.syncNow" %} | Look right now |
| {% w "settings.dataSync.externalProfiles" %} | Fetch names and pictures of people who only have a Nostr key |

## Storage

What your network says is stored in your browser, so that Attention is fast and also works when a relay is down. {% w "settings.storage.title" %} shows how much that is.

If you want, Attention clears old things away when it becomes too much: ratings of posts you have not seen for 180 days, or statements of people who are no longer in your network. Both switches are off at the start. What you said yourself is never cleared.

{% sees "both" %}
To fetch what your people say, Attention asks [the relays](/manual/relays/) for their keys. Whoever runs a relay can see which keys your internet address asks for.
{% endsees %}
