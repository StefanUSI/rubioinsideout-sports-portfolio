#!/usr/bin/env python3
"""
Finds the athlete in the hero clips and writes the camera paths that keep them
in frame to media/tracks.json. Run it after adding a clip to media/clips.json
or changing its `start`, `max`, `rotate` or `zoom`, before `npm run media:video`.

  pip install onnxruntime opencv-python-headless numpy
  python scripts/track-athlete.py [clip ...]

Needs ffmpeg. The detector (YOLOX-S, Apache 2.0) is downloaded on first use.
"""
import json, os, subprocess, sys, tempfile, urllib.request
import cv2, numpy as np, onnxruntime as ort

MODEL_URL = "https://github.com/Megvii-BaseDetection/YOLOX/releases/download/0.1.1rc0/yolox_s.onnx"
MODEL = os.path.join(tempfile.gettempdir(), "yolox_s.onnx")
if not os.path.exists(MODEL):
    urllib.request.urlretrieve(MODEL_URL, MODEL)
session = ort.InferenceSession(MODEL, providers=["CPUExecutionProvider"])
SIZE, FPS = 640, 5
grids, strides = [], []
for stride in (8, 16, 32):
    n = SIZE // stride
    y, x = np.meshgrid(np.arange(n), np.arange(n), indexing="ij")
    grids.append(np.stack((x, y), 2).reshape(-1, 2))
    strides.append(np.full((n * n, 1), stride))
GRID, STRIDE = np.concatenate(grids), np.concatenate(strides)


def people(image):
    """Boxes (x, y, w, h) and scores of all people in a frame."""
    h, w = image.shape[:2]
    ratio = min(SIZE / h, SIZE / w)
    canvas = np.full((SIZE, SIZE, 3), 114, np.float32)
    small = cv2.resize(image, (int(w * ratio), int(h * ratio)))
    canvas[: small.shape[0], : small.shape[1]] = small
    out = session.run(None, {session.get_inputs()[0].name: canvas.transpose(2, 0, 1)[None]})[0][0]
    xy, wh = (out[:, :2] + GRID) * STRIDE, np.exp(out[:, 2:4]) * STRIDE
    score = out[:, 4] * out[:, 5]
    keep = score > 0.25
    boxes, score = np.concatenate((xy[keep] - wh[keep] / 2, wh[keep]), 1) / ratio, score[keep]
    chosen = cv2.dnn.NMSBoxes(boxes.tolist(), score.tolist(), 0.25, 0.45)
    return [(boxes[i], float(score[i])) for i in np.array(chosen).flatten()]


def read(clip):
    """Frames of the used part of a master, as (frames, width, height)."""
    src = f"media/video/{clip['src']}"
    info = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:stream_side_data=rotation", "-of", "json", src], capture_output=True, text=True, check=True)
    stream = json.loads(info.stdout)["streams"][0]
    w, h = stream["width"], stream["height"]
    if any(abs(d.get("rotation", 0)) == 90 for d in stream.get("side_data_list", [])):
        w, h = h, w
    turn = f",rotate={clip['rotate']}*PI/180" if clip.get("rotate") else ""
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(clip.get("start", 0)), "-t", str(clip["max"]), "-i", src, "-vf", f"fps={FPS}{turn},scale={w}:{h}", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3), w, h


def follow(frames, w, h):
    """The box of the same person through all frames: large, certain and close to where they just were."""
    last, found = None, []
    for frame in frames:
        def rank(item):
            (x, y, bw, bh), certainty = item
            value = certainty * np.sqrt(bw * bh) / h
            return value if last is None else value - 1.2 * np.hypot(x + bw / 2 - last[0], y + bh / 2 - last[1]) / w
        candidates = people(frame)
        box = max(candidates, key=rank)[0] if candidates else None
        if box is not None:
            last = (box[0] + box[2] / 2, box[1] + box[3] / 2)
        found.append(box)
    seen = [i for i, box in enumerate(found) if box is not None]
    if not seen:
        return np.tile([w * 0.5, h * 0.35, 0, h * 0.3], (len(found), 1)), 0
    known = np.array([found[i] for i in seen])
    return np.stack([np.interp(range(len(found)), seen, known[:, k]) for k in range(4)], 1), len(seen)


def smooth(values, sigma=2.6):
    values = np.array([np.median(values[max(0, i - 2) : i + 3]) for i in range(len(values))])
    radius = int(sigma * 3)
    kernel = np.exp(-np.arange(-radius, radius + 1) ** 2 / 2 / sigma**2)
    return np.convolve(np.pad(values, radius, mode="edge"), kernel / kernel.sum(), "valid")


def path(boxes, clip, w, h, name, ratio):
    zoom = clip.get("zoom", {}).get(name, 1)
    cw = min(w, h * ratio) / zoom
    cw, ch = int(cw // 2 * 2), int(cw / ratio // 2 * 2)
    right = w * (1 - clip.get("trimRight", 0))
    top, tall = boxes[:, 1], boxes[:, 3]
    # A person taller than the crop loses the feet, never the head.
    y = np.where(tall > 0.86 * ch, top - 0.07 * ch, top + tall / 2 - ch / 2)
    if name == "wide" and w <= h:  # wide screens cut off more and carry a title below: air above the head, and rather high
        y = np.minimum(top - 0.14 * ch, top + tall / 2 - 0.4 * ch)
    x = np.clip(smooth(boxes[:, 0] + boxes[:, 2] / 2 - cw / 2), 0, max(0, right - cw))
    y = np.clip(smooth(y), 0, h - ch)
    if clip.get("rotate"):  # stay clear of the empty corners
        x, y = np.clip(x, 40, right - cw), np.full_like(y, (h - ch) / 2)
    return {"size": [cw, ch], "path": [[round(t / FPS, 1), round(float(x[t])), round(float(y[t]))] for t in range(0, len(boxes), 2)]}


clips = {k: v for k, v in json.load(open("media/clips.json")).items() if not k.startswith("$")}
tracks = json.load(open("media/tracks.json")) if os.path.exists("media/tracks.json") else {}
for name in sys.argv[1:] or clips:
    frames, w, h = read(clips[name])
    boxes, seen = follow(frames, w, h)
    tracks[name] = {"wide": path(boxes, clips[name], w, h, "wide", 16 / 9 if w > h else 3 / 2), "tall": path(boxes, clips[name], w, h, "tall", 4 / 5)}
    print(f"{name}: athlete found in {seen} of {len(frames)} frames")
json.dump({k: v for k, v in tracks.items() if k in clips}, open("media/tracks.json", "w"), separators=(",", ":"))
