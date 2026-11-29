"""Build course MP3 packs with Kokoro 82M v1.0 and ffmpeg.

Install kokoro-onnx 0.6.1. Provide the model and voice array from
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0.
The model and inference code are build dependencies. Run synthesis only in
an environment with outbound network access disabled.
"""
import argparse
from concurrent.futures import ProcessPoolExecutor
import json
from pathlib import Path
import subprocess

import numpy as np
from kokoro_onnx import Kokoro
from onnxruntime import InferenceSession, SessionOptions, disable_telemetry_events

ROOT = Path(__file__).resolve().parents[1]
SAMPLE_RATE = 24000
VOICES = [
    ("af_heart", "en-us"),
    ("bm_george", "en-gb"),
    ("bf_emma", "en-gb"),
    ("am_michael", "en-us"),
    ("af_nova", "en-us"),
    ("bm_fable", "en-gb"),
]
ENGINE = None


def initialize(model, voices):
    global ENGINE
    disable_telemetry_events()
    options = SessionOptions()
    options.intra_op_num_threads = 1
    options.inter_op_num_threads = 1
    engine = InferenceSession(model, sess_options=options, providers=["CPUExecutionProvider"])
    ENGINE = Kokoro.from_session(engine, voices)


def build(payload):
    group, lessons = payload
    cache = {}
    timing = {}
    audio = []
    cursor = 0
    for lesson in lessons:
        timing[lesson["id"]] = []
        for segment in lesson["segments"]:
            key = segment["id"]
            if key not in cache:
                speaker, accent = VOICES[(group * 2 + segment["voice"]) % len(VOICES)]
                speed = (0.91, 0.96, 1.00, 1.04, 1.08, 1.11)[lesson["phase"]]
                if segment["voice"] % 2:
                    speed *= 0.98
                samples, rate = ENGINE.create(segment["text"], voice=speaker, speed=speed, lang=accent)
                if rate != SAMPLE_RATE:
                    raise ValueError(f"Unexpected sample rate: {rate}")
                gap = 0.24 if segment["id"].endswith("-0") else 0.15
                cache[key] = np.concatenate((samples, np.zeros(round(rate * gap), dtype=np.float32)))
            chunk = cache[key]
            audio.append(chunk)
            timing[lesson["id"]].append([round(cursor / SAMPLE_RATE, 4),
                                          round((cursor + len(chunk)) / SAMPLE_RATE, 4)])
            cursor += len(chunk)
    target = ROOT / "audio" / f"case-{group + 1:02}.mp3"
    temporary = target.with_suffix(".tmp.mp3")
    pcm = np.clip(np.concatenate(audio) * 32767, -32768, 32767).astype("<i2")
    subprocess.run(
        ["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-f", "s16le", "-ar",
         str(SAMPLE_RATE), "-ac", "1", "-i", "pipe:0", "-c:a", "libmp3lame", "-b:a",
         "24k", str(temporary)], input=pcm.tobytes(), check=True,
    )
    temporary.replace(target)
    return {"path": f"audio/{target.name}", "bytes": target.stat().st_size, "timing": timing}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("model")
    parser.add_argument("voices")
    parser.add_argument("--jobs", type=int, default=4)
    args = parser.parse_args()
    source = "\n".join((ROOT / "lessons" / name).read_text() for name in ["core-cases.js", "core.js"])
    lessons = json.loads(subprocess.check_output(
        ["node", "-"], input=(source + "\nprocess.stdout.write(JSON.stringify(expandedCore));").encode()
    ))
    (ROOT / "audio").mkdir(exist_ok=True)
    if len(lessons) != 180:
        raise ValueError(f"Expected 180 lessons, found {len(lessons)}")
    jobs = [(i, lessons[i * 6:(i + 1) * 6]) for i in range(len(lessons) // 6)]
    with ProcessPoolExecutor(max_workers=args.jobs, initializer=initialize,
                             initargs=(args.model, args.voices)) as pool:
        packs = []
        for pack in pool.map(build, jobs):
            print(pack["path"], pack["bytes"], flush=True)
            packs.append(pack)
    index = ROOT / "audio" / "index.js"
    index.write_text("globalThis.courseAudio = " + json.dumps(packs, separators=(",", ":")) + ";\n")


if __name__ == "__main__":
    main()
