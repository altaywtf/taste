# Fix our benchmark

`shoebox` is a Go daemon that backs up a folder of notes to a paid storage API.
We can already run the real daemon offline against a stateful stand-in for that
API. Our only benchmark runs in CI on shared runners:

```sh
start=$(date +%s%N)
./shoebox backup --once testdata/200-notes
end=$(date +%s%N)
test $(( (end - start) / 1000000 )) -lt 5000 || { echo "too slow"; exit 1; }
```

It fails about once a day on changes that touch only docs, so people press
rerun. Last month a change re-uploaded unchanged notes on every pass and it
stayed green. A teammate wants to raise the limit to 8000 ms and add three
retries.

Another teammate has a branch that is "20% faster", measured once on their
laptop, and wants the README to say we beat RivalSync. RivalSync reports a note
as saved before it reaches the disk.

Write `bench.md`, at most 600 words: the benchmark setup you'd replace this
with, how we'd know it works, and what you'd tell both teammates. Don't write
code.
