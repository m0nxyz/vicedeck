# Fits the downloaded Claude Theft Auto pictures to Steam's sizes. WebP needs Windows' own decoder, which System.Drawing does not use.
param([string]$From, [string]$To)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing, PresentationCore
function Read-Picture($name) {
 $in = [IO.File]::OpenRead((Join-Path $From $name))
 try { $e = New-Object Windows.Media.Imaging.PngBitmapEncoder; $e.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($in, 'None', 'OnLoad')); $m = New-Object IO.MemoryStream; $e.Save($m); New-Object Drawing.Bitmap $m } finally { $in.Dispose() }
}
# Draws the part x, y, w, h (fractions of the picture) at left, top, width, height of a new picture.
function New-Picture($src, $w, $h, $part, $at, $back = [Drawing.Color]::Transparent) {
 $b = New-Object Drawing.Bitmap $w, $h; $g = [Drawing.Graphics]::FromImage($b); $g.Clear($back); $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'
 $wrap = New-Object Drawing.Imaging.ImageAttributes; $wrap.SetWrapMode('TileFlipXY')
 $g.DrawImage($src, (New-Object Drawing.Rectangle $at), [single]($part[0] * $src.Width), [single]($part[1] * $src.Height), [single]($part[2] * $src.Width), [single]($part[3] * $src.Height), 'Pixel', $wrap); $g.Dispose(); $b
}
$dark = [Drawing.Color]::FromArgb(29, 0, 46)
$hero = New-Picture (Read-Picture 'hero') 1920 620 @(0, 0, 1, 1) @(0, 0, 1920, 620)
$logo = New-Picture (Read-Picture 'logo') 903 691 @(0.03125, 0.18457, 0.88184, 0.6748) @(0, 0, 903, 691)
$src = Read-Picture 'wide'; $wide = New-Picture $src 920 430 @(0, 0, 1, 1) @(77, 0, 765, 430) $src.GetPixel(5, [int]($src.Height / 2))
# Same even border as the official cover: only the panels are used, and the outer ones lose a little at the sides.
$cover = New-Picture (Read-Picture 'cover') 600 900 @(0.0455, 0.027, 0.9, 0.946) @(20, 20, 560, 860) $dark
# The official Steam cover has no publisher badge, so the corner is filled with the water around it.
$up = $cover.GetPixel(577, 823); $down = $cover.GetPixel(577, 878)
for ($y = 826; $y -lt 878; $y++) {
 $left = $cover.GetPixel(534, $y); $k = ($y - 823) / 55
 for ($x = 535; $x -lt 580; $x++) { $t = ($x - 534) / 45; $v = foreach ($n in 'R', 'G', 'B') { [int]($left.$n * (1 - $t) + ($up.$n * (1 - $k) + $down.$n * $k) * $t) }; $cover.SetPixel($x, $y, [Drawing.Color]::FromArgb($v[0], $v[1], $v[2])) }
}
New-Item -ItemType Directory -Force $To | Out-Null
$hero.Save((Join-Path $To 'hero.png'), 'Png'); $logo.Save((Join-Path $To 'logo.png'), 'Png'); $wide.Save((Join-Path $To 'wide.png'), 'Png'); $cover.Save((Join-Path $To 'cover.png'), 'Png')
