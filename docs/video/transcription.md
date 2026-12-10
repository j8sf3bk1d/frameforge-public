# Local transcription and captions

A transcript is a draft of what was heard, with approximate segment timings.
Review it against the audio, correct the wording and boundaries, then use the
reviewed cues to build captions. Keep the source audio and every draft unchanged.
If you already have a timestamped SRT file, start at **Convert reviewed cues**.

## One local route: whisper.cpp

This example uses macOS with Homebrew, FFmpeg, `whisper-cli`, and a local GGML
Whisper model. It runs locally after the tool and model are installed; it does
not use a provider account. Other platforms can follow the upstream
[whisper.cpp setup](https://github.com/ggml-org/whisper.cpp#quick-start).

```sh
brew install whisper.cpp ffmpeg
```

The Homebrew install does not include model weights. Choose and download a model
using the [upstream model instructions](https://github.com/ggml-org/whisper.cpp/tree/master/models),
then use its path below. Models vary in size and quality; allow download time and
disk space. The [Homebrew formula](https://formulae.brew.sh/formula/whisper.cpp)
documents the package and supported platforms.

Put your source in ignored `private/` and choose new output names for each run:

```sh
mkdir -p private
ffmpeg -n -i private/source.mp4 -vn -ar 16000 -ac 1 -c:a pcm_s16le private/speech-v001.wav
whisper-cli -m /absolute/path/to/ggml-model.bin -f private/speech-v001.wav -l en -osrt -of private/transcript-v001
```

Change `-l en` to the actual language, or consult `whisper-cli --help` for other
options. The command produces `private/transcript-v001.srt`. Inspect the SRT
while listening, then save corrections under a new name such as
`private/transcript-reviewed-v001.srt`. Whisper can mishear words, omit speech,
or place boundaries poorly; sung words and overlapping voices are especially
uncertain. If the source was trimmed, note which audio timeline defines zero.

## Convert reviewed cues

Convert the reviewed SRT to an editable JSON handoff:

```sh
python3 scripts/srt_to_cues.py private/transcript-reviewed-v001.srt private/cues-v001.json
```

Each cue has an ID, start and end in seconds, and text. End times are exclusive.
The converter requires ordered, non-overlapping SRT cues and refuses to
overwrite an existing file. If it rejects the file, fix its ordering, timing or
format before retrying. This format is a small example, not a universal schema;
an agent can adapt it for a different composition or transcript provider.

## Try the included caption example

The fictional [reviewed SRT](../../examples/captions/reviewed.srt) and its
[converted cues](../../examples/captions/cues.json) are paired with the sample's
instrumental tone to demonstrate layout and timing; they are not a transcript
of that tone. With the README's dependencies installed, render the example:

```sh
npx remotion render src/index.jsx CaptionExample out/caption-example-v001.mp4
```

Inspect the actual video. The composition reads `examples/captions/cues.json`,
shows each cue at its rounded frame boundaries and hides the sample title cards.
For your own video, give the agent your reviewed cues and local media and ask it
to adapt or write a composition; the original `npm run render` command remains
specific to `FirstLight`.

A hosted transcription API, an existing local service, or manual timestamps can
produce the same kind of handoff. Known-script alignment and lyric/karaoke timing
are separate problems: a speech transcript or segment timestamps alone do not
establish accurate sung-word alignment. Rendering consumes the saved cues and
completed media, not a running transcription service.
