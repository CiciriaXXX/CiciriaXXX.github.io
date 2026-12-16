"""Prepare Peng Rongxin's portrait, reference artworks, and narrative beat captures for A Great Big Tree."""
import argparse
import io
import json
import subprocess
from pathlib import Path
from PIL import Image, ImageCms

ROOT = Path(__file__).resolve().parents[1]
PENGART_TEXTURES = Path(r'C:\Projects\PengArt\Assets\Intro\Textures')
PENGART_CREDITS = PENGART_TEXTURES / 'Credits'
UPLOADED = Path(r'C:\Users\Administrator\.gemini\antigravity\brain\a961443b-de50-4207-ae38-6e8741233efe\.user_uploaded')
VIDEO_SOURCE = Path(r'C:\申请\作品集\好大一棵树\FULL.mp4')
OUTPUT = ROOT / 'public/a-great-big-tree/design'

# Clean crop of the physical print scan (removes rough left tabletop & uneven white paper border)
PORTRAIT = ('artist-portrait', UPLOADED / 'media_1797437264572_7b211271.jpg', (122, 49, 936, 634))

ARTWORKS = [
    # 3 primary reference works
    ('art-tree', PENGART_TEXTURES / '_QS04936_sRGB.png', True, None),
    ('art-peony', PENGART_CREDITS / '青花斗彩《清雅素磬》 (1).jpg', True, None),
    ('art-summer', PENGART_CREDITS / '_QS04895.jpg', True, None),
    # 6 newly supplied true-color sRGB captures of finished ceramic works
    ('other-plate', UPLOADED / 'media_1797438394504_6ac3e9d6.jpg', False, None),
    ('other-blue-vase', UPLOADED / 'media_1797438329441_d3ccefde.jpg', False, None),
    ('other-autumn-jar', UPLOADED / 'media_1797438345011_da8d98ef.jpg', False, None),
    ('other-banyan-plaque', UPLOADED / 'media_1797438254610_ab9b4509.jpg', False, None),
    ('other-greatwall-vase', UPLOADED / 'media_1797438359895_1ebd799a.jpg', False, None),
    ('other-glaze-vase', UPLOADED / 'media_1797438304697_f361d784.jpg', False, (2, 0, 296, 584)),
    # 6 finished xin fencai porcelain plaques from PengArt
    ('art-morning-2003', PENGART_TEXTURES / '_QS04937_sRGB.png', False, None),
    ('art-spring-2006', PENGART_TEXTURES / '_QS04929_sRGB.png', False, None),
    ('art-hill-2008', PENGART_TEXTURES / '_QS04928_sRGB.png', False, None),
    ('art-autumn-2009', PENGART_TEXTURES / '_QS04926_sRGB.png', False, None),
    ('art-morning-song-2009', PENGART_TEXTURES / '_QS04927_sRGB.png', False, None),
    ('art-river-2010', PENGART_TEXTURES / '_QS04921_sRGB.png', False, None),
]

BEATS = {
    'beat-sketches': '56',
    'beat-mist-ox': '165',
    'beat-peonies': '213',
    'beat-fragments': '234',
    'beat-gathering': '384',
    'beat-gallery-handshake': '397',
}


def to_srgb(image: Image.Image) -> Image.Image:
    """Safely convert CMYK or tagged RGB images to sRGB without color shift."""
    icc = image.info.get('icc_profile')
    if image.mode == 'CMYK' and icc:
        try:
            src_prof = ImageCms.ImageCmsProfile(io.BytesIO(icc))
            dst_prof = ImageCms.createProfile('sRGB')
            return ImageCms.profileToProfile(image, src_prof, dst_prof, outputMode='RGB')
        except Exception:
            pass
    if image.mode != 'RGB':
        return image.convert('RGB')
    return image


def save_image_pair(image: Image.Image, dest_dir: Path, public_prefix: str, name: str, full_max: int, preview_max: int):
    rgb = to_srgb(image)
    full = rgb.copy()
    full.thumbnail((full_max, full_max), Image.Resampling.LANCZOS)
    full.save(dest_dir / f'{name}.webp', 'WEBP', quality=92, method=6)

    preview = full.copy()
    preview.thumbnail((preview_max, preview_max), Image.Resampling.LANCZOS)
    preview.save(dest_dir / f'{name}-preview.webp', 'WEBP', quality=88, method=6)

    return {
        'src': f'{public_prefix}/{name}-preview.webp',
        'fullSrc': f'{public_prefix}/{name}.webp',
        'width': preview.width,
        'height': preview.height,
    }


def prepare(ffmpeg: str, skip_beats: bool = False):
    art_dir = OUTPUT / 'artworks'
    beat_dir = OUTPUT / 'beats'
    art_dir.mkdir(parents=True, exist_ok=True)
    beat_dir.mkdir(parents=True, exist_ok=True)

    # Remove stale artwork files that are no longer referenced (e.g., removed sketches/decals)
    keep_names = {PORTRAIT[0]} | {name for name, _, _, _ in ARTWORKS}
    for old_file in art_dir.glob('*.webp'):
        stem = old_file.stem.removesuffix('-preview')
        if stem not in keep_names:
            old_file.unlink()

    metadata = {}

    # Grandfather portrait
    p_name, p_path, p_crop = PORTRAIT
    with Image.open(p_path) as image:
        cropped = image.crop(p_crop)
        metadata[p_name] = save_image_pair(
            cropped,
            art_dir,
            '/a-great-big-tree/design/artworks',
            p_name,
            full_max=1600,
            preview_max=900,
        )

    # Artworks
    for name, src_path, is_primary, crop_box in ARTWORKS:
        with Image.open(src_path) as image:
            prepared = image.crop(crop_box) if crop_box else image
            metadata[name] = save_image_pair(
                prepared,
                art_dir,
                '/a-great-big-tree/design/artworks',
                name,
                full_max=2048 if is_primary else 1800,
                preview_max=1100 if is_primary else 720,
            )

    # Gameplay beats
    existing_json = ROOT / 'src/data/treeDesignImages.json'
    existing_meta = json.loads(existing_json.read_text(encoding='utf-8')) if existing_json.exists() else {}
    if skip_beats and all((beat_dir / f'{name}-preview.webp').exists() and name in existing_meta for name in BEATS):
        for name in BEATS:
            metadata[name] = existing_meta[name]
    else:
        tmp_png = beat_dir / '_tmp.png'
        try:
            for name, ts in BEATS.items():
                subprocess.run([
                    ffmpeg, '-y', '-loglevel', 'error',
                    '-ss', ts, '-i', str(VIDEO_SOURCE),
                    '-frames:v', '1', str(tmp_png),
                ], check=True)
                with Image.open(tmp_png) as image:
                    metadata[name] = save_image_pair(
                        image,
                        beat_dir,
                        '/a-great-big-tree/design/beats',
                        name,
                        full_max=1920,
                        preview_max=960,
                    )
        finally:
            if tmp_png.exists():
                tmp_png.unlink()

    existing_json.write_text(
        json.dumps(metadata, indent=2, ensure_ascii=False) + '\n',
        encoding='utf-8',
    )
    print(f'Prepared {len(metadata)} design images.', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--ffmpeg', default=r'C:\pinokio\bin\miniconda\Library\bin\ffmpeg.exe')
    parser.add_argument('--skip-beats', action='store_true')
    args = parser.parse_args()
    prepare(args.ffmpeg, skip_beats=args.skip_beats)
