webF1A
======

Browser-native converter for JieLi F1A audio to WAV. Single HTML file. No upload, no server, no WASM, no dependencies. Drop a `.f1a`, listen, save a 16-bit PCM mono WAV. Decoder reverse-engineered from JieLi's `f1a.exe`. `TEST.f1a` output matches the reference `out.wav` byte for byte.

## What F1x is

F1x is JieLi's compact fixed-point audio codec. F1A is the file variant this reads.

### Container

- optional `F1A` magic plus a container-type byte
- bit-packed header, not byte aligned: sample-rate bit (8k/16k; container can force 12k/24k/32k), `flag4a`, `profileIdx`, `bandIdx`, `field155`, `expWidth`, then `9 - read(expWidth)` twice for `exp157`/`exp158`
- `N = 1 << exp157`, `bandOffset = 9 - exp157`, `param4e = bandIdx==1 ? 3 : 4`
- tables baked in: profiles, bands, tail, scale tables, Huffman, COS

### Per frame

- shift `exp159/exp157/exp158`, read new `exp158`, read nonzero bit; silent frame if clear
- gain from 7-bit chunks; `local10 = gain/20`, `local48 = gain%20`; escape width `escBits`
- optional band scaling (`flag4a`): band flags, per-band scalefactors, `limit`
- **side data**: read 10 table indices and synthesize the spectrum, or reuse previous
- **synthesis**: per-bin even/odd polynomials in `c = ±COS`, 24-bit mantissa + exponent, track min exponent, renormalize with restoring-division reciprocal, scale to `±[0x20,0x3f]`, apply `SCALE20`/`SCALE10` tables
- **entropy**: run-length + Huffman (`HUFF2`); packed run/value, escape (`escBits` + 9-bit run), end-of-block, `limit`, sign bit; per-band resets; scaling `spec * SCALE20 >>18`, `* SCALE10[local10]`, `*mult1c`; output rounded shifts `37-4*local10` / `30-4*local10`
- **noise** (`flag4a`): 16-bit LCG (`*-0x34d1+1`, `*0x4cb2f+1`, `&0xffff`, reset `0x2000`, seed `1/0`); `noise = ((int)((hi<<16|lo)>>8) * 0x2378ef) >> 35`, added per bin
- **inverse MDCT**: fixed-point, COS butterflies, rounding `0x20000`/`0x40000`, shifts 18/19, radix-2 bit-reversal, recombine
- **window / overlap-add**: `winLen = min(1<<exp159, N)>>1`, `flatEnd`, COS window both sides, tail `clip((spec+1)>>1)`, pass-through middle
- **PCM**: clip to int16, mono s16

### Fixed point

Everything is integer, not float. Explicit rounding, 32x32->64 multiply, `1<<(k-1)` rounding, 64-bit arithmetic shift (`cl>=64 -> sign`, `cl>=32 -> hi>>`, else `shrd`+`sar`), C-style truncation, masked shifts, `int8`/`int16` mantissa+exponent. A bit-exact port has to match this; it's verified byte-for-byte on `TEST.f1a`, and `S000.f1a` (test files from different sources, one from the official encoder, one from a online forum) (16 kHz, `flag4a=1`, noise on) matches in length with tiny noise-path differences.

## Chips

F1A/F1x is used across JieLi AD14x, AD15x, AD16x, AD17x. Also supported on Bluetooth SoCs AC690x, AC692x, AW30x.

## Disclaimer

This project is not affiliated in any way with Zhuhai Jieli Technology, it is just an educational project for decoding an audio file. This tool is intended for educational purposes only. The creator is not responsible for what you do with it.