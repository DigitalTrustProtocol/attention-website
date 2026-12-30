# Plan

The website of Attention, at https://attention.trust.dance.

## The idea

**You are the center.** The logo of Attention is a set of rings around a point.
That is also how it works: you, the people you trust, the people they trust. So
the rings carry the site. On the front page they are a real map: click a face,
and the timeline beside it changes, because the page does the same calculation
as the extension.

The front page starts with one concrete case instead of a slogan: *48,213
likes. Mira says skip it.* The same invented people appear everywhere: in the
timeline, the stories, the manual, and every picture.

## Pages

| Page | Job |
| --- | --- |
| `/` | Understand it in ten seconds, and try it |
| `/stories/` | What it is good for, as short stories |
| `/start/` | How to get it today, Demo, a key, the first people |
| `/manual/` | One page for each function |
| `/privacy/` | What stays with you, and what everybody can see |
| `/relay/` | What our relay does, and how to run your own |
| `/help/` | Questions and answers, and where to report a problem |
| 404 | A way back |

The protocol itself is explained at https://dtp.trust.dance, not here.

## How it is made

- Eleventy writes plain HTML. Everything can be read without scripts.
- `lib/walk.js` decides who is trusted. The build and the browser use the same
  file.
- Words on buttons come from the extension's own `en.json`
  (`src/_data/words.json`), so the manual cannot drift away from the app. A
  missing word stops the build.
- Pictures are real screenshots of the extension, light and dark, on a page with
  invented people and posts.
- What is true today (version, store, relay) is in one file,
  `src/_data/status.json`.
- No trackers, no cookies, nothing loaded from other servers.
- `npm run check` looks for dead links, missing texts, and things that must not
  be public. GitHub Actions runs it before every deploy.

## Rules for the text

- Everyday words. Say what it does, not how great it is.
- Say what others can see, on every page of the manual.
- Say what is not there yet.
- What is planned for later versions is not advertised.
