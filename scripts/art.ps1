# Makes Steam's cover, banner, logo and wide images from the game's own splash screen.
# A cover.png, hero.png (or .jpg), logo.png, wide.png or icon.png in the "own" folder is used instead of the one made here.
param([string]$Game, [string]$Out, [string]$Own)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force $Out | Out-Null
function New-Canvas($w, $h) { $script:b = New-Object Drawing.Bitmap $w, $h; $script:g = [Drawing.Graphics]::FromImage($b); $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'; $g.SmoothingMode = 'AntiAlias' }
function Add-Part($x, $y, $w, $h, $dx, $dy, $dw, $dh) { $g.DrawImage($src, (New-Object Drawing.Rectangle $dx, $dy, $dw, $dh), [single]$x, [single]$y, [single]$w, [single]$h, 'Pixel') }
$file = [Drawing.Image]::FromFile((Join-Path $Game 'xbs_splash.png'))
New-Canvas 1920 1080; $g.DrawImage($file, 0, 0, 1920, 1080); $src = $b; $file.Dispose()

New-Canvas 920 430; Add-Part 0 90 1920 898 0 0 920 430; $b.Save((Join-Path $Out 'wide.png'), 'Png')

# Banner: characters from the splash screen blended into one picture, with calm sky on the left where Steam draws the logo.
function Get-Part($x, $y, $w, $h, $dw, $dh) { New-Canvas $dw $dh; Add-Part $x $y $w $h 0 0 $dw $dh; $script:b }
function Add-Soft($part, $left, $fade, $fadeRight) { # draws a part whose sides fade into what is behind it
 for ($i = 0; $i -lt $part.Width; $i += 4) {
  $a = 1.0; if ($i -lt $fade) { $a = $i / $fade }; if ($part.Width - $i -lt $fadeRight) { $a = [Math]::Min($a, ($part.Width - $i) / $fadeRight) }
  $m = New-Object Drawing.Imaging.ColorMatrix; $m.Matrix33 = [single]($a * $a * (3 - 2 * $a)); $at = New-Object Drawing.Imaging.ImageAttributes; $at.SetColorMatrix($m)
  $g.DrawImage($part, (New-Object Drawing.Rectangle ($left + $i), 0, 4, $part.Height), $i, 0, 4, $part.Height, 'Pixel', $at); $at.Dispose()
 }
}
$pair = Get-Part 394 36 523 300 2162 1240
$man = Get-Part 1524 40 352 385 1134 1240
New-Canvas 3840 1240; $g.InterpolationMode = 'NearestNeighbor'; $g.PixelOffsetMode = 'Half'; $g.SmoothingMode = 'None'
$sky = New-Object Drawing.Drawing2D.LinearGradientBrush (New-Object Drawing.Rectangle 0, 0, 1900, 1240), ([Drawing.Color]::FromArgb(158, 118, 200)), ([Drawing.Color]::FromArgb(255, 200, 165)), 90
$mix = New-Object Drawing.Drawing2D.ColorBlend 3; $mix.Colors = [Drawing.Color[]]@([Drawing.Color]::FromArgb(158, 118, 200), [Drawing.Color]::FromArgb(238, 142, 186), [Drawing.Color]::FromArgb(255, 200, 165)); $mix.Positions = [single[]]@(0, 0.55, 1); $sky.InterpolationColors = $mix
$g.FillRectangle($sky, 0, 0, 1900, 1240)
Add-Soft $pair 1000 420 10; Add-Soft $man 2760 300 0
$jpg = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$q = New-Object Drawing.Imaging.EncoderParameters 1; $q.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), ([long]90)
$b.Save((Join-Path $Out 'hero.jpg'), $jpg, $q)

# Logo: cut along the outline of the "VI".
$pts = @(46, 52, 446, 52, 506, 186, 577, 186, 634, 52, 1363, 52, 1363, 1050, 976, 1050, 976, 857, 640, 857, 540, 1072)
$poly = for ($i = 0; $i -lt $pts.Count; $i += 2) { New-Object Drawing.PointF ($pts[$i] / 2 + 560), ($pts[$i + 1] / 2 + 310) }
$tex = New-Object Drawing.TextureBrush $src
New-Canvas 1320 1024; $g.ScaleTransform(2, 2); $g.TranslateTransform(-582, -335); $g.FillPolygon($tex, [Drawing.PointF[]]$poly); $b.Save((Join-Path $Out 'logo.png'), 'Png')

# Cover: the splash panels laid out like the official box art. Drawn at double size, then halved for clean edges.
$logo = $b; New-Canvas 1200 1800; $g.Clear([Drawing.Color]::FromArgb(30, 0, 45))
function Add-Panel($x, $y, $scale, $pts) { # splash point (x, y) goes to the first corner
 $t = New-Object Drawing.TextureBrush $src; $t.ResetTransform(); $t.TranslateTransform($pts[0] * 2, $pts[1] * 2); $t.ScaleTransform($scale * 2, $scale * 2); $t.TranslateTransform(-$x, -$y)
 $p = for ($i = 0; $i -lt $pts.Count; $i += 2) { New-Object Drawing.PointF ($pts[$i] * 2), ($pts[$i + 1] * 2) }
 $g.FillPolygon($t, [Drawing.PointF[]]$p); $t.Dispose()
}
Add-Panel 66 32 0.56 @(16, 16, 167, 16, 167, 262, 16, 254)           # helicopter
Add-Panel 440 32 0.68 @(176, 16, 424, 16, 424, 300, 176, 300)      # Jason and Lucia
Add-Panel 1538 572 0.44 @(433, 16, 584, 16, 584, 220, 433, 225)    # motorbike
Add-Panel 40 491 0.62 @(16, 263, 214, 273, 214, 580, 16, 590)      # beach
Add-Panel 1191 440 0.55 @(413, 234, 584, 229, 584, 566, 413, 574)  # gold chains
Add-Panel 474 652 0.75 @(16, 599, 204, 589, 204, 884, 16, 884)     # car
Add-Panel 829 752 0.5736 @(213, 479, 404, 479, 404, 640, 213, 646) # alligator
Add-Panel 1540 34 0.588 @(413, 583, 584, 575, 584, 884, 413, 884)  # bank
Add-Panel 998 34 0.785 @(213, 655, 404, 649, 404, 884, 213, 884)   # boat
$g.DrawImage($logo, 124, 444, 800, 620); $big = $b
New-Canvas 600 900; $g.DrawImage($big, (New-Object Drawing.Rectangle 0, 0, 600, 900)); $b.Save((Join-Path $Out 'cover.png'), 'Png')
Copy-Item (Join-Path $Game 'xbs_logo_150.png') (Join-Path $Out 'icon.png')
if ($Own) {
 foreach ($n in 'cover.png', 'logo.png', 'wide.png', 'icon.png') { if (Test-Path (Join-Path $Own $n)) { Copy-Item (Join-Path $Own $n) (Join-Path $Out $n) } }
 (Get-Item (Join-Path $Out 'cover.png')).LastWriteTime = Get-Date # a copy keeps its old date, and Steam would then show the cover it remembers for that date
 $n = 'hero.png', 'hero.jpg' | Where-Object { Test-Path (Join-Path $Own $_) } | Select-Object -First 1
 if ($n) { $file = [Drawing.Image]::FromFile((Join-Path $Own $n)); New-Canvas 1920 620; $g.DrawImage($file, (New-Object Drawing.Rectangle 0, 0, 1920, 620)); $file.Dispose(); $b.Save((Join-Path $Out 'hero.jpg'), $jpg, $q) } # the size of Steam's own banners: Steam shrinks larger ones badly
}

# Small blurred banner for the page background, like the one Steam ships with normal games.
$file = [Drawing.Image]::FromFile((Join-Path $Out 'hero.jpg'))
New-Canvas 24 8; $g.DrawImage($file, (New-Object Drawing.Rectangle 0, 0, 24, 8)); $small = $b; $file.Dispose()
New-Canvas 192 62; $at = New-Object Drawing.Imaging.ImageAttributes; $at.SetWrapMode('TileFlipXY')
$g.DrawImage($small, (New-Object Drawing.Rectangle 0, 0, 192, 62), 0, 0, 24, 8, 'Pixel', $at)
$b.Save((Join-Path $Out 'blur.jpg'), $jpg, $q)
