from pathlib import Path
from PIL import Image
import numpy as np
import cv2

FILES = [
    "おこ_Bonpedia_個別ロゴ_透過.png",
    "にこ_Bonpedia_個別ロゴ_透過.png",
    "ひょえ_Bonpedia_個別ロゴ_透過.png",
    "もぐ_Bonpedia_個別ロゴ_透過.png",
    "ねむ_Bonpedia_個別ロゴ_透過.png",
    "てれ_Bonpedia_個別ロゴ_透過.png",
    "にじ_Bonpedia_個別ロゴ_透過.png",
]

def remove_outer_pastel_background(path: Path) -> bool:
    im = Image.open(path).convert("RGBA")
    arr = np.array(im)
    rgb = arr[:, :, :3].astype(np.int16)
    alpha = arr[:, :, 3]

    # Already transparent: do not process a second time.
    if np.any(alpha < 255):
        print(f"SKIP (already has transparency): {path.name}")
        return False

    h, w = alpha.shape
    patch = max(8, min(18, min(h, w) // 18))
    corners = [
        rgb[:patch, :patch].reshape(-1, 3),
        rgb[:patch, -patch:].reshape(-1, 3),
        rgb[-patch:, :patch].reshape(-1, 3),
        rgb[-patch:, -patch:].reshape(-1, 3),
    ]
    bg_samples = np.array([np.median(p, axis=0) for p in corners], dtype=np.float32)

    # The unwanted matte is a very light warm/pink field. Keep neutral white
    # details and sticker outlines by requiring a small warm-color component.
    dist = np.stack([
        np.sqrt(np.sum((rgb.astype(np.float32) - sample) ** 2, axis=2))
        for sample in bg_samples
    ], axis=0).min(axis=0)
    warm_chroma = (rgb[:, :, 0] - rgb[:, :, 1]) >= 5
    light = np.min(rgb, axis=2) >= 185
    candidate = (dist <= 58) & warm_chroma & light

    # Only remove candidate pixels connected to the outer canvas edge.
    count, labels = cv2.connectedComponents(candidate.astype(np.uint8), connectivity=8)
    edge_labels = np.unique(np.concatenate([
        labels[0, :], labels[-1, :], labels[:, 0], labels[:, -1]
    ]))
    edge_labels = edge_labels[edge_labels != 0]
    if len(edge_labels) == 0:
        print(f"NO EDGE MATTE FOUND: {path.name}")
        return False
    connected = np.isin(labels, edge_labels)

    # Feather the boundary so antialiased edges do not leave a pale fringe.
    # Neutral whites (including white logo lettering and outlines) are retained.
    feather = np.clip((dist - 18.0) / 40.0, 0.0, 1.0)
    new_alpha = alpha.copy()
    new_alpha[connected] = np.minimum(new_alpha[connected], (feather[connected] * 255).astype(np.uint8))

    # Keep fully opaque artwork unchanged and preserve all original RGB values.
    arr[:, :, 3] = new_alpha
    Image.fromarray(arr, "RGBA").save(path, optimize=True)
    removed = int(np.count_nonzero(new_alpha == 0))
    print(f"PROCESSED {path.name}: {w}x{h}, transparent pixels={removed}")
    return True

changed = False
for name in FILES:
    p = Path(name)
    if p.exists():
        changed = remove_outer_pastel_background(p) or changed
    else:
        print(f"MISSING: {name}")

if not changed:
    print("No logo files needed processing.")
