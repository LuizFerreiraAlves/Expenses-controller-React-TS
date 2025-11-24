Why does a component render?

- Hooks changed (state, context, reducer...);
- Props changed;
- Parent re-rendered;

What is the rendering flow?

1. React recreates the HTML from a given interface
2. Compares to the previous HTML version
3. If changed, rewrites the HTML

Memo:

0. Hooks changed or props changed (deep comparison)
0.1. Compares to the hooks and props' previous versions
0.2. If something changed, enter the rendering flow above

Useful only for heavy HTML pages with a lot of content; unnecessary, otherwise