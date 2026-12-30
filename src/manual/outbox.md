---
title: The outbox and the time to undo
description: What you say is not sent at once. It waits a few seconds, so that a slip of the finger stays between you and your computer.
short: Outbox and undo
group: Your network
order: 19
---
## Three seconds to think again

After you trust somebody or rate a post, you see it on your screen right away. But it goes out only after three seconds. If you choose something else in that time, only the last choice is sent. If you take it back in that time, nothing is sent at all.

Too short? Open the gear, choose {% w "settings.dataSync" %}, and change {% w "settings.dataSync.publishDelay" %}. Everything from 1 to 300 seconds is possible.

## Look into the outbox

{% shot "outbox", "The Outbox Manager with statements that wait for five minutes, and others that are published. Each has the buttons Publish now and Remove.", "Here the waiting time is set to five minutes." %}

In the window to trust somebody, press {% w "content.dialog.openOutbox" %}. You can also open the gear, choose {% w "settings.cockpit" %}, and then <b class="ui">Outbox</b>.

| Button | What it does |
| --- | --- |
| <b class="ui">Publish now</b> | Sends this one without waiting |
| <b class="ui">Publish all now</b> | Sends everything that waits |
| <b class="ui">Remove</b> | Deletes it from your computer. If it was not sent yet, nobody ever sees it |

Behind each line stands how many relays have it. If a relay does not answer, Attention tries again later by itself. If a relay refused something, you read the reason here.

{% sees "both" %}
What waits is private. What was sent is public. Removing it here afterwards does not call it back from the relays: use {% w "content.card.delete" %} for that.
{% endsees %}
