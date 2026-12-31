---
title: Advanced Zone
description: For the curious. Look at everything Attention has stored, and delete it if you want to.
group: Everything else
order: 23
---
Open the gear and choose {% w "settings.cockpit" %}. A page with tabs opens. It is in English only, and the words are more technical than elsewhere.

| Tab | What is in it |
| --- | --- |
| <b class="ui">Users</b> | The X accounts Attention has seen |
| <b class="ui">Posts</b> | The posts it knows |
| <b class="ui">Events</b> | The signed statements, as they came from the relays |
| <b class="ui">Outbox</b> | [What waits to be sent](/manual/outbox/) |
| <b class="ui">Telemetry</b> | Numbers about storage and synchronizing. Despite the name, none of it is sent to anybody |
| <b class="ui">Logs</b> | Which relays had trouble |
| <b class="ui">Danger Zone</b> | Delete things for good |

## Delete your data

{% shot "delete", "The Danger Zone with three choices: Delete all, Delete private key and logout, and Delete cached data.", "" %}

| Choice | What goes | What stays |
| --- | --- | --- |
| {% w "security.deleteAll" %} | Keys, accounts, data, and settings | Nothing |
| {% w "security.deleteKeys" %} | Your keys | The data |
| {% w "security.deleteCache" %} | The data. It is fetched again | Your keys, and what is not sent yet |

Type *DELETE ME* to confirm. This cannot be undone, so [save the recovery file](/manual/recovery-file/) first. If something of yours has not been sent to any relay yet, the page tells you how much would be lost.

{% sees "both" %}
This deletes what is on your computer. What you have published stays on the relays. Take your statements back *before* you delete the key: without it, nobody can.
{% endsees %}
