# 《雨夜快遞》Rainy Night Courier（暫名）

雨夜飛行送貨遊戲：喺未來香港夜市上空接單、取貨、限時送達、賺錢升級架車。
自由飛行、四個特訓賽道、收集碎片同影相模式保留。

Derivative work based on the open-source city engine of
[Neon Zenith](https://github.com/billpwchan/neon-zenith) by Bill Chan (MIT).
See `DERIVATIVE.md` for what changed, `CREDITS.md` for third-party asset
licences still in the build, and `CUT_LEDGER.md` for the per-cut record.

## Run locally

Node ≥ 20.19:

```bash
npm ci --ignore-scripts
npm run dev        # http://127.0.0.1:5200
```

`npm run build` writes a static site to `dist/` (the phone half-size texture
copies, including `tex/signs.s.webp`, are generated during the build).

WebGPU is used where available, with an automatic WebGL2 fallback.
Touch controls and lighter textures are built in for phones.
