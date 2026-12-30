---
title: Path and Graph
description: Two pictures of your network. Path shows how one answer reached you. Graph lets you look around.
group: The side panel
order: 10
---
## Path: how did this reach me?

{% shot "path", "The Path page. From Robin at the left, lines go to Mira and Aiko, from both to Priya, and from Priya to Omar.", "You are at the left. Robin has never heard of Omar, but Mira and Aiko both trust Priya, and Priya trusts him." %}

Open somebody in the side panel and press {% w "panel.path" %}. You see yourself at the left and the person at the right, with everybody between. If an answer surprises you, look here: often it hangs on one single person you trust. If you no longer agree with that person, you know where to change it.

## Graph: who is around?

{% shot "graph", "The Graph page with Priya in the middle and lines to Mira, Aiko, and Omar.", "" %}

{% w "panel.graph" %} starts at the person you have open and shows who trusts them and whom they trust. Click somebody to go on from there.

## The settings at the left

| Setting | What it does |
| --- | --- |
| {% w "graph.section.mode" %} | Switch between {{ "graph.mode.graph" | word }} and {{ "graph.mode.path" | word }} |
| {% w "graph.search" %} | Find somebody in the picture by name |
| {% w "graph.filterFinalStatements" %} | Show only Trust, Neutral, or Distrust |
| {% w "graph.direction" %} | {{ "graph.outgoing" | word }}: whom they trust. {{ "graph.incoming" | word }}: who trusts them |
| {% w "graph.showLabels" %} {% w "graph.showUserIcons" %} | Names and photos. Without photos a large picture is faster |
| {% w "graph.layout" %} | {{ "graph.layout.force" | word }} lets them float. {{ "graph.layout.radial" | word }} puts them in rings around the person |

The settings can be folded away with the small arrow at their edge. Green lines are trust, red ones are distrust. When something new has been said since you opened the page, a line at the top offers {% w "graph.refresh" %}.

{% sees "private" %}
The picture is drawn in your browser from public statements. Only you see it.
{% endsees %}
