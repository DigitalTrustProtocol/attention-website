---
title: Report a problem
description: You don't need an account anywhere. Write what went wrong, right in the extension, and see whether somebody else has met it too.
group: Everything else
order: 22
---
{% if not status.relayOpen %}{% tip %}
**Not yet for everybody.** Reports go to the relay of this project, and that one is not open to the public yet. Until then, please write to [GitHub]({{ site.newIssue }}) or to <{{ site.mail }}>.
{% endtip %}{% endif %}

{% shot "report-read", "The page Problem reports. At the left a list of three problems, at the right one of them with a comment.", "" %}

Open the gear and choose {% w "settings.problems" %}. A page of its own opens.

## Write a report

{% shot "report-new", "The form for a new report. Below the text it asks: Is it one of these? and shows a known problem.", "" %}

{% steps %}
1. Press {% w "problems.new" %}.
2. Write what you did, what happened, and what you expected. The first line becomes the title.
3. {% w "problems.similar" %} shows known problems with the same words. If yours is there, add a comment instead.
4. Leave {% w "problems.withDetails" %} ticked if you can. Open {% w "problems.technical" %} to read exactly what is sent: version, browser, settings, whether your relays answer, and whether Attention still finds its way around X. Never a key, a name, or a post.
5. Press {% w "problems.send" %}.
{% endsteps %}

{% tip %}
**Could somebody use the problem to harm others?** Then don't write it here, because everybody can read it. [Report it privately on GitHub]({{ site.security }}).
{% endtip %}

## Find a problem

Everybody can write a report, so your trust network keeps the list clean. The first list below the search has four choices:

| Choice | You see |
| --- | --- |
| {% w "problems.fromNetwork" %} | Reports of people in your network, and your own |
| {% w "problems.fromMine" %} | Only what you wrote |
| {% w "problems.fromUndistrusted" %} | Everybody, without those you or your network distrust. Good for finding new people |
| {% w "problems.fromEveryone" %} | Really everybody, also spam |

The second list shows {% w "problems.statusOpen" %}, {% w "problems.showDone" %}, or {% w "problems.showAll" %}. The search finds words, names, and the number of a report, such as *#65ab1a5a*. When something is hidden, the page says so, and {% w "problems.showHidden" %} brings it out.

Click the name of an author to open them in the side panel, and to trust or distrust them.

## Help with it

Everybody can comment, and everybody can press {% w "problems.markSolved" %}, {% w "problems.close" %}, or {% w "problems.reopen" %}. Such a mark counts for those who have you in their network. Nobody is in charge of the list.

{% sees "public" %}
Reports, comments, and marks are public, with your key. This is true in [Demo](/manual/demo/) as well.
{% endsees %}
