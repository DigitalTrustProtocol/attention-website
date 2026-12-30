---
title: The side panel
description: The marks on X give you the short answer. The panel beside the page gives you the reasons.
group: The side panel
order: 5
---
## Open it

Click the icon of Attention in the toolbar of Chrome, or click a pill or the left side of a post on X. If you don't see the icon in the toolbar, look behind the puzzle piece and pin it.

The panel stays open while you read. Click another person or post on X, and the panel shows that one.

{% shot "home", "The start of the panel: a reminder to connect the X account and save a recovery file, the choice between Live and Demo, and two numbers.", "The start of the panel. Two reminders, and the choice between Live and Demo." %}

## The start of the panel

Before you choose anybody, you see:

- what is left to do: {% w "account.completeSetup" %} and {% w "recovery.save" %}, until both are done;
- the {% w "panel.mode" %}: {% w "panel.modeLive" %} is real, and {% w "panel.modeDemo" %} is [for practice](/manual/demo/);
- how much Attention knows so far: the number of trust statements, and of X accounts it has seen.

At the top is the X account you are signed in with. Click it to [connect it with your key](/manual/connect/). The gear opens all settings.

## Four kinds of things

At the top left the panel always tells you what you are looking at. Below that, the order is the same each time: the thing itself, then the answer, then the button for your own answer.

| Label | It shows | You recognize it by |
| --- | --- | --- |
| [{{ "panel.role.avatar" | word }}](/manual/x-user/) | An account on X | A round photo and the banner from X |
| [{{ "panel.role.signer" | word }}](/manual/nostr-user/) | A key that signs statements | A square picture, purple |
| [{{ "panel.role.post" | word }}](/manual/x-post/) | One post | The post itself, small |
| [{{ "panel.role.binding" | word }}](/manual/binding/) | Whether an account and a key belong together | Both next to each other |

Round is always X, and square and purple is always Nostr, also in lists and in the graph.

## Move around

Nearly every name in the panel can be clicked, so you can walk from person to person. The two arrows at the top left bring you {{ "panel.subjectHeader.historyBack" | word }} and {{ "panel.subjectHeader.historyForward" | word }}. The cross closes the person, and you are at the start again.

{% sees "private" %}
Nobody is told that you looked at them.
{% endsees %}
