# Fastest Line Counter

Node 22 program for the make.fun bounty
`u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6`.

`main.ts` reads the single case file in `/input/<id>.in` and writes
`/output/<id>.out` with three lines: the number of lines, the number
of distinct lines, and the most repeated line followed by one space
and its count. Ties go to the line smallest in UTF-8 byte order.
Lines split on LF or CRLF, with no empty line after a final break.

Run locally against a case directory:

```
node main.ts <input-dir> <output-dir>
```

Each `<id>.out` must match the reference byte for byte.

MIT licensed.
