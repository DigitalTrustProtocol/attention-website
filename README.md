# attention.trust.dance

The website of [Attention](https://github.com/DigitalTrustProtocol/BrowserExtension), a Chrome extension
that shows on X what people you trust think of an account or a post.

Plain HTML, made with [Eleventy](https://www.11ty.dev). No trackers, no cookies, nothing from other servers.
The idea behind the design is in [PLAN.md](PLAN.md).

## Run it

You need Node.js 22 or newer.

```sh
npm install
npm run dev      # http://localhost:8110, follows your changes
npm run check    # tests, build, dead links, things that must not be public
```

A push to `main` runs the check and puts the result online (`.github/workflows/deploy.yml`).

## Change it

| You want to change | Look here |
| --- | --- |
| **Version, store address, whether our relay is open** | `src/_data/status.json`. All pages follow |
| A page of the manual | `src/manual/*.md`. `group` and `order` at the top decide its place in the menu |
| Another page | `src/*.njk`. Most are Markdown inside |
| Front page and its living timeline | `src/index.njk`, `src/assets/js/live.js` |
| Who is trusted, and why | `lib/walk.js`, with tests in `test/` |
| The invented people and posts | `src/_data/world.json`, `src/assets/faces`, `src/assets/art` |
| Colors and shapes | `src/assets/css/site.css` |

**When Attention is in the Chrome Web Store:** put its address in `storeUrl` in `status.json`. The button then
appears on the front page, under Get started, and in the answers, and the instructions for building it go away.

### Helpers for texts

| Write | You get |
| --- | --- |
| `{% w "panel.path" %}` | A word from a button, exactly as in the extension. An unknown name stops the build |
| `{% shot "path", "What the picture shows", "Text below it" %}` | A picture, light or dark as the reader has it |
| `{% steps %}` … `{% endsteps %}` | A numbered list as steps |
| `{% sees "public" %}` … `{% endsees %}` | The box that says who can see it: `public`, `private`, or `both` |
| `{% tip %}` … `{% endtip %}` | A hint |

### When the extension changes

- `npm run words` fetches its language file again. Then `npm run check`.
- The pictures are in `src/assets/shots/light` and `dark`, with the same names. They are screenshots of the real
  extension at double size, on a stand-in for X. **Never take one with real people, real posts, or a real key.**
- `shots/` takes them again. It needs the extension beside this repository, built with `npm run build`:

  ```sh
  cd shots && npm install
  bash all.sh          # every scene, light and dark, about four minutes. Nothing reaches the internet
  node pics.mjs        # cuts them to size and puts them into the site. Names after it: only those
  ```

  `node store.mjs` takes the five pictures for the Chrome Web Store and puts them into the repository of the extension.

  The invented people, their posts, and what they say are in `shots/world.mjs`; `node export.mjs ..` gives the site the same.

## License

[MIT](LICENSE). The typeface Gabarito has the [SIL Open Font License](src/assets/fonts/gabarito-license.txt).
X is a trademark of its owner. This is an independent project.
