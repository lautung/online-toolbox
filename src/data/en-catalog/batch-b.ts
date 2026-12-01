import type { EnToolCopy } from "./types";
import type { SlugsIn } from "../tool-slugs";

/** 英文目录文案 · 批次 B：image / pdf / media / css / puzzle（62 个媒体与文件工具）。 */
export const enCatalogB: Record<
  SlugsIn<"image" | "pdf" | "media" | "css" | "puzzle">,
  EnToolCopy
> = {
  qrcode: {
    title: "QR Code Generator",
    description:
      "Generate QR codes for text, URLs, WiFi, or contact cards, with logo, gradient, and dot styles, exported as PNG or SVG",
    keywords: ["qrcode", "qr code generator", "qr code", "wifi qr"],
  },
  "qrcode-batch": {
    title: "Batch QR Code Generator",
    description:
      "Generate QR codes in bulk from multi-line input, set file names with name|content pairs, and download everything as a ZIP",
    keywords: ["qrcode", "batch", "qr code batch", "bulk qr"],
  },
  barcode: {
    title: "Barcode Generator",
    description:
      "Create CODE128, EAN, UPC, ITF, or Code39 barcodes with custom colors and sizes, exported as PNG or SVG",
    keywords: ["barcode", "barcode generator", "code128", "ean", "upc"],
  },
  "barcode-batch": {
    title: "Batch Barcode Generator",
    description:
      "Generate barcodes in bulk from multi-line input, set file names with name|content pairs, and download all as a ZIP",
    keywords: ["barcode", "batch", "bulk barcode"],
  },
  "pay-qr-merge": {
    title: "Combined Payment QR Code",
    description:
      "Merge WeChat Pay and Alipay payment QR codes into one image, add a shop name or note, and export as PNG",
    keywords: ["pay", "qr", "merge", "payment qr", "wechat pay", "alipay"],
  },
  "image-compress": {
    title: "Image Compressor",
    description:
      "Compress JPG, PNG, WebP, and AVIF images in batches, with adjustable quality to shrink files before download",
    keywords: ["image", "compress", "image compressor", "jpg", "webp", "avif"],
  },
  "image-convert": {
    title: "Image Format Converter",
    description:
      "Convert between HEIC, PNG, WebP, AVIF, BMP, and TIFF, turn GIF into APNG, fill transparent backgrounds, and keep EXIF",
    keywords: ["image", "convert", "heic", "webp", "avif", "png"],
  },
  "favicon-generator": {
    title: "Favicon Generator",
    description:
      "Turn one image into a favicon.ico plus Apple Touch, Android 192/512, PWA maskable icons, a manifest, and HTML snippet",
    keywords: ["favicon", "generator", "favicon generator", "pwa", "apple touch icon"],
  },
  "exif-clean": {
    title: "EXIF Data Cleaner",
    description:
      "Strip EXIF, GPS, and XMP metadata from JPG and PNG files in one click, optionally keeping rotation, with lossless byte-level editing",
    keywords: ["exif", "clean", "exif remover", "metadata", "gps"],
  },
  "image-mosaic": {
    title: "Image Mosaic and Blur",
    description:
      "Mask parts of an image with mosaic, Gaussian blur, or solid color blocks using a brush or rectangle selection, all in your browser",
    keywords: ["image", "mosaic", "blur", "pixelate", "censor"],
  },
  placeholder: {
    title: "Placeholder Image Generator",
    description:
      "Create placeholder images with custom size, colors, and text, export as SVG or PNG, or copy a data URI for immediate use",
    keywords: ["placeholder", "image placeholder", "svg", "data uri"],
  },
  "image-crop": {
    title: "Image Cropper",
    description:
      "Crop images with aspect ratio presets, circular cropping, and rotation or flipping, then download the result in your browser",
    keywords: ["image", "crop", "image cropper", "circle crop", "rotate"],
  },
  color: {
    title: "Color Tools",
    description:
      "Convert between HEX, RGB, and HSL, build color palettes, and check contrast against WCAG guidelines",
    keywords: ["color", "hex", "rgb", "hsl", "wcag", "palette"],
  },
  "id-photo": {
    title: "ID Photo Maker",
    description:
      "Create ID photos with a magic-wand cutout, swap the background color, and choose from standard print sizes",
    keywords: ["id", "photo", "id photo", "passport photo", "background"],
  },
  cutout: {
    title: "Background Remover",
    description:
      "Remove image backgrounds, export with transparency, and save to several formats, all processed in your browser",
    keywords: ["cutout", "background remover", "remove background", "transparent"],
  },
  "img-watermark": {
    title: "Image Watermark",
    description:
      "Add text or image watermarks to photos, tile them diagonally, drag them into place, and start from ready-made templates",
    keywords: ["img", "watermark", "image watermark", "tile"],
  },
  "grid-cut": {
    title: "Grid Image Splitter",
    description:
      "Split an image into 3x3, 6, or 4 tiles with optional margins and social-media layout presets, then download everything as a ZIP",
    keywords: ["grid", "cut", "image splitter", "nine grid", "zip"],
  },
  "long-image": {
    title: "Long Image Stitcher",
    description:
      "Stitch multiple images vertically or horizontally into one long image, with drag ordering, spacing, background, and alignment controls",
    keywords: ["long", "image", "image stitcher", "stitch", "collage"],
  },
  "photo-collage": {
    title: "Photo Collage Maker",
    description:
      "Combine 1 to 9 photos with over 30 templates and 6 aspect ratios, adjusting spacing, corners, background, and pan or zoom",
    keywords: ["photo", "collage", "collage maker", "template"],
  },
  "gif-maker": {
    title: "GIF Maker",
    description:
      "Build GIFs from a set of images or frames pulled from a video, and split GIF frames apart, with frame rate, loop, and size controls",
    keywords: ["gif", "maker", "gif maker", "animate", "frames"],
  },
  "comic-pack": {
    title: "Comic Packer",
    description:
      "Bundle images into a CBZ comic archive with natural sorting, zero-padded names, right-to-left manga order, and ComicInfo metadata",
    keywords: ["comic", "pack", "cbz", "tachiyomi", "komga", "manga"],
  },
  "photo-info": {
    title: "Photo Info Viewer",
    description:
      "Inspect a photo's EXIF data, GPS location, and camera settings without uploading it anywhere",
    keywords: ["photo", "info", "exif", "gps", "metadata"],
  },
  "img-to-ascii": {
    title: "Image to ASCII",
    description:
      "Turn images into ASCII art with a color mode and custom character sets, and download results for a batch as a ZIP",
    keywords: ["img", "ascii", "image to ascii", "ascii art"],
  },
  "chart-maker": {
    title: "Chart Maker",
    description:
      "Build 13 kinds of financial charts from pasted or imported Excel data, customize color themes, and export as PNG or SVG",
    keywords: ["chart", "maker", "chart maker", "excel", "financial chart"],
  },
  "stardew-food-card": {
    title: "Stardew Food Card",
    description:
      "Upload a food photo and add a pixel-art info card with the Fusion Pixel font, category colors, and drag or zoom, then export a PNG",
    keywords: ["stardew", "food", "card", "pixel art", "food card"],
  },
  ocr: {
    title: "OCR Text Recognition",
    description:
      "Extract text from images with PaddleOCR PP-OCRv4, handling mixed Chinese and English, by drag, paste, or file pick, then copy results",
    keywords: ["ocr", "text recognition", "paddleocr", "image to text"],
  },
  whiteboard: {
    title: "Hand-drawn Whiteboard",
    description:
      "Sketch on an Excalidraw-style board with rectangles, arrows, sticky notes, text, and images, exporting PNG, SVG, or .excalidraw files",
    keywords: ["whiteboard", "drawing board", "excalidraw", "sketch"],
  },
  "pdf-merge": {
    title: "PDF Merge",
    description:
      "Combine multiple PDF files into one, reorder pages by dragging, and process everything in your browser",
    keywords: ["pdf", "merge", "pdf merge", "combine pdf"],
  },
  "pdf-split": {
    title: "PDF Split",
    description:
      "Split a PDF by page ranges or into one file per page, then download the results as a ZIP",
    keywords: ["pdf", "split", "pdf split", "extract pages"],
  },
  "img-to-pdf": {
    title: "Image to PDF",
    description:
      "Convert JPG, PNG, and WebP images into a PDF, at original size or laid out on A4 pages, by dragging files in",
    keywords: ["img", "pdf", "image to pdf", "jpg to pdf"],
  },
  "pdf-to-img": {
    title: "PDF to Image",
    description:
      "Convert PDF pages to PNG or JPG at 1x, 2x, or 3x resolution, choosing the page range to export",
    keywords: ["pdf", "img", "pdf to image", "pdf to png"],
  },
  "pdf-to-text": {
    title: "PDF Text Extractor",
    description:
      "Extract text from a PDF as TXT or Markdown, with heuristic heading and paragraph detection and a page range picker",
    keywords: ["pdf", "text", "pdf to text", "extract text"],
  },
  "pdf-edit": {
    title: "PDF Page Editor",
    description:
      "Reorder, rotate, and delete PDF pages from a thumbnail view, with a preview before you download",
    keywords: ["pdf", "edit", "pdf editor", "reorder pages", "rotate pdf"],
  },
  "pdf-watermark": {
    title: "PDF Watermark",
    description:
      "Stamp PDFs with a text or image watermark, tile it diagonally, and start from ready-made templates",
    keywords: ["pdf", "watermark", "pdf watermark", "stamp"],
  },
  "pdf-sign": {
    title: "PDF Sign and Stamp",
    description:
      "Draw a handwritten signature or upload a stamp, drag it into position, and keep the original text layer intact",
    keywords: ["pdf", "sign", "pdf signature", "stamp", "esign"],
  },
  "pdf-page-number": {
    title: "PDF Page Numbers",
    description:
      "Add page numbers in the header or footer with several formats, optionally skipping the cover, keeping the text layer",
    keywords: ["pdf", "page", "number", "pdf page numbers"],
  },
  "pdf-remove-page-number": {
    title: "Remove PDF Page Numbers",
    description:
      "Drag a box over a page number to cover the same spot on every page, with mirroring for odd and even pages and color-matched fill",
    keywords: ["pdf", "remove", "page", "number", "erase page numbers"],
  },
  "pdf-compress": {
    title: "PDF Compressor",
    description:
      "Shrink PDFs at three quality levels, especially effective on scanned documents, with all processing done in your browser",
    keywords: ["pdf", "compress", "pdf compressor", "shrink pdf"],
  },
  "pdf-decrypt": {
    title: "PDF Decrypt",
    description:
      "Remove the open password and lift copy or print restrictions from a PDF while keeping its text layer intact",
    keywords: ["pdf", "decrypt", "remove password", "unlock pdf"],
  },
  "pdf-encrypt": {
    title: "PDF Encrypt",
    description:
      "Protect a PDF with AES-256 and an open password or owner password, disabling copying, printing, or editing as needed",
    keywords: ["pdf", "encrypt", "aes-256", "password protect pdf"],
  },
  "pdf-diff": {
    title: "PDF Diff",
    description:
      "Compare two PDFs pixel by pixel, highlight differences in red, and scroll both side by side in sync, all in your browser",
    keywords: ["pdf", "diff", "pdf compare", "compare pdf"],
  },
  "phone-cam": {
    title: "Cross-device Camera Stream",
    description:
      "Connect by scanning a QR code and stream a camera over WebRTC P2P between phones or between phone and PC, best on the same WiFi",
    keywords: ["phone", "cam", "camera streaming", "webrtc", "p2p"],
  },
  "video-compress": {
    title: "Video Compressor",
    description:
      "Lower bitrate, resolution, or frame rate to shrink a video while keeping its audio track, exporting an MP4 in your browser",
    keywords: ["video", "compress", "mp4", "video compressor"],
  },
  "video-to-ascii": {
    title: "Video to ASCII",
    description:
      "Play a video as live ASCII character animation with color mode, adjustable frame rate, and a custom character set",
    keywords: ["video", "ascii", "video to ascii", "ascii art"],
  },
  "subtitle-convert": {
    title: "Subtitle Converter",
    description:
      "Convert between SRT, VTT, LRC, and ASS, repair GBK or Big5 encoding glitches, shift timing, and strip style tags by dropping a file",
    keywords: ["subtitle", "convert", "srt", "vtt", "ass", "lrc"],
  },
  "video-audio-extract": {
    title: "Extract Audio from Video",
    description:
      "Pull the audio track out of a video as MP3, WAV, or AAC, optionally clipping a time range, entirely in your browser",
    keywords: ["video", "audio", "extract", "mp3", "wav"],
  },
  "audio-trim": {
    title: "Audio Trimmer",
    description:
      "Trim audio to a chosen time range and export MP3, WAV, or AAC, reading MP3, WAV, M4A, and FLAC in your browser",
    keywords: ["audio", "trim", "audio trimmer", "mp3"],
  },
  "audio-convert": {
    title: "Audio Converter",
    description:
      "Convert between MP3, WAV, AAC, M4A, and FLAC, with an optional bitrate setting, all processed in your browser",
    keywords: ["audio", "convert", "audio converter", "flac", "m4a"],
  },
  "audio-merge": {
    title: "Audio Merger",
    description:
      "Join several audio clips into one continuous track in the order you choose, with MP3, WAV, AAC, M4A, and FLAC support",
    keywords: ["audio", "merge", "audio joiner", "combine audio"],
  },
  "audio-split": {
    title: "Audio Splitter",
    description:
      "Split audio by duration or at chosen time points and download the parts as a ZIP, with MP3, WAV, AAC, M4A, and FLAC support",
    keywords: ["audio", "split", "audio splitter", "zip"],
  },
  "audio-volume": {
    title: "Audio Volume Adjuster",
    description:
      "Raise or lower volume, normalize loudness to LUFS, and limit peaks to avoid clipping, with MP3, WAV, AAC, M4A, and FLAC support",
    keywords: ["audio", "volume", "lufs", "normalize", "limiter"],
  },
  "audio-tempo": {
    title: "Audio Speed Changer",
    description:
      "Change speed from 0.25x to 4x while keeping the pitch, preview live, and export MP3, WAV, AAC, M4A, or FLAC",
    keywords: ["audio", "tempo", "speed", "pitch"],
  },
  "audio-fade": {
    title: "Audio Fade In and Out",
    description:
      "Apply a fade-in at the start or a fade-out at the end, separately or together, with live preview and MP3, WAV, AAC, M4A, or FLAC output",
    keywords: ["audio", "fade", "fade in", "fade out"],
  },
  "css-gradient": {
    title: "CSS Gradient",
    description:
      "Build linear, radial, or conic gradients by dragging color stops and adjusting angle, pick a preset, and copy the CSS",
    keywords: ["css", "gradient", "css gradient", "linear gradient"],
  },
  "css-shadow": {
    title: "Box Shadow Generator",
    description:
      "Generate box, text, or drop shadows with stacked layers and drag-to-offset controls, plus Material and Neumorphism presets",
    keywords: ["css", "shadow", "box shadow", "text shadow"],
  },
  "css-bezier": {
    title: "Cubic Bezier Generator",
    description:
      "Edit cubic-bezier easing curves visually, preview the animation, try iOS or Material presets, and copy the CSS",
    keywords: ["css", "bezier", "easing", "cubic-bezier"],
  },
  "css-radius": {
    title: "CSS Border Radius",
    description:
      "Set each corner's x and y radius for elliptical corners, with symmetric mode, px or % units, and pill or organic presets",
    keywords: ["css", "radius", "border radius", "css border radius"],
  },
  "css-clip-path": {
    title: "CSS Clip Path",
    description:
      "Build polygon, circle, ellipse, or inset clip paths by dragging vertices, with star, arrow, and speech bubble presets",
    keywords: ["css", "clip", "path", "clip path"],
  },
  "css-flexbox": {
    title: "Flexbox and Grid Generator",
    description:
      "Generate Flex and Grid layouts visually, preview them live, start from common presets, and copy the CSS",
    keywords: ["css", "flexbox", "grid", "layout generator"],
  },
  "rubik-tutorial": {
    title: "Rubik's Cube 3D Tutorial",
    description:
      "Learn the 2x2, 3x3, 4x4, Megaminx, and Pyraminx with CFOP basics, algorithm playback, and demos of any alg you enter",
    keywords: ["rubik", "tutorial", "rubik's cube", "cfop", "algorithm"],
  },
  "chess-openings": {
    title: "Chess Openings",
    description:
      "Study 20 openings and replay 4 famous games, practice by guessing the next move, and paste PGN in a fullscreen board",
    keywords: ["chess", "openings", "chess openings", "pgn"],
  },
  "memory-match": {
    title: "Memory Match Game",
    description:
      "Play the classic memory card game at 3x4, 4x4, 4x5, or 6x6 across six themes, with a move timer and best scores saved locally",
    keywords: ["memory", "match", "memory game", "card matching"],
  },
};
