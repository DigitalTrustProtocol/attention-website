---
title: Relays
description: A relay is a small post office. You hand in what you say, and others pick it up there. You choose which ones you use.
group: Your network
order: 17
---
{% shot "network", "The page Network with one active relay, a field to add another one, and the button Publish list.", "" %}

## Why there are several

There is no server of Attention that everything depends on. Your statements go to several relays, run by different people. If one is down or refuses something, the others still have it.

Attention starts with these:

- <code>{{ status.relay }}</code>, run by this project{% if not status.relayOpen %}. **It is not open to the public yet.** Until then you will see it as {% w "network.relayDown" %}, and the others do the work.{% endif %}
{% for r in status.publicRelays %}- <code>{{ r }}</code>
{% endfor %}

If you build Attention from the source code, take care to [use the right command](/start/). The other one is for development, and knows only the first of these.

## Add one, or turn one off

{% steps %}
1. Open the gear and choose {% w "settings.network" %}.
2. Type an address that starts with *wss://* and press {% w "common.add" %}.
3. {% w "network.relayOn" %} and {% w "network.relayOff" %} switch a relay. At least one has to stay on.
4. **R** means that Attention reads from it, **W** that it writes to it. Click them to change that.
{% endsteps %}

A relay at home, on your own computer or network, often has an address that starts with *ws://*. You can use it, but the connection is not encrypted: others on the way can read what you ask for and send. Attention warns you about it, before you add it and for as long as you use it.

The dot in front of the address is green when the relay answers. Below it you read when it last did.

## Tell others where you are

{% w "network.publishList" %} sends the list of your relays to the relays themselves. That is worth doing if you use unusual ones: people who trust you then know where to look. Relays at home and those without encryption are left out of the list, because nobody else can use them. Attention also asks up to eight relays that people in your network have named in this way.

{% sees "public" %}
What you send to a relay is public, and a relay can keep it as long as it wants. The people who run it can also see your internet address, like every website you visit.
{% endsees %}

Want to know what our own relay accepts, or run one yourself? See the [relay guide](/relay/).
