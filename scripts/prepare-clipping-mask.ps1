# Prepare and align Clipping Mask breakdown assets under public/clipping-mask/.
Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'

$sourceDir = 'C:\Users\Administrator\SiaCecil\作品集\剪贴遮罩'
$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..')
$outDir = Join-Path $repoRoot 'public\clipping-mask'
$metaOut = Join-Path $repoRoot 'src\data\clippingMaskImages.json'

New-Item -ItemType Directory -Force $outDir | Out-Null

$copies = [ordered]@{
  'palette-saccharide'   = @{ src = 'Pasted image 20261202163510.png'; out = 'palette-saccharide.png' }
  'ref-windows-paint'    = @{ src = 'Pasted image 20261202163707.png'; out = 'ref-windows-paint.png' }
  'level-1-surface'      = @{ src = 'Pasted image 20261201231922.png'; out = 'level-1-surface.png' }
  'level-1-underlying'   = @{ src = 'Pasted image 20261201231908.png'; out = 'level-1-underlying.png' }
  'level-2-surface'      = @{ src = 'Pasted image 20261201233318.png'; out = 'level-2-surface.png' }
  'level-2-underlying'   = @{ src = 'Pasted image 20261201233335.png'; out = 'level-2-underlying.png' }
  'level-3-surface'      = @{ src = 'Pasted image 20261201233724.png'; out = 'level-3-surface.png' }
  'level-3-underlying'   = @{ src = 'Pasted image 20261201233753.png'; out = 'level-3-underlying.png' }
  'level-4-surface'      = @{ src = 'Pasted image 20261202000621.png'; out = 'level-4-surface.png' }
  'level-4-underlying'   = @{ src = 'Pasted image 20261202000636.png'; out = 'level-4-underlying.png' }
  'level-5-surface'      = @{ src = 'Pasted image 20261202000657.png'; out = 'level-5-surface.png' }
  'level-5-underlying'   = @{ src = 'Pasted image 20261202000712.png'; out = 'level-5-underlying.png' }
  'level-6-surface'      = @{ src = 'Pasted image 20261202000827.png'; out = 'level-6-surface.png' }
  'level-6-underlying'   = @{ src = 'Pasted image 20261202000759.png'; out = 'level-6-underlying.png' }
  'level-7-surface'      = @{ src = 'Pasted image 20261202000950.png'; out = 'level-7-surface.png' }
  'level-7-underlying'   = @{ src = 'Pasted image 20261202001316.png'; out = 'level-7-underlying.png' }
  'level-8-surface'      = @{ src = 'Pasted image 20261202001554.png'; out = 'level-8-surface.png' }
  'level-8-underlying'   = @{ src = 'Pasted image 20261202002403.png'; out = 'level-8-underlying.png' }
  'playtest-showcase'    = @{ src = '48e77a68659afd5fedcde933dbee841.jpg'; out = 'playtest-showcase.jpg' }
  'ui-visual-guide'      = @{ src = 'Pasted image 20261201225200.png'; out = 'ui-visual-guide.png' }
}

# Each shader comparison capture contains the same 288x288 mask square.
# Crop with a uniform 44px margin around the mask so all 4 images align pixel-for-pixel (376x376).
$crops = [ordered]@{
  'shader-before-unapplied' = @{ src = 'Pasted image 20261201225911.png'; out = 'shader-before-unapplied.png'; x = 46; y = 19; w = 376; h = 376 }
  'shader-before-applied'   = @{ src = 'Pasted image 20261201225948.png'; out = 'shader-before-applied.png';   x = 36; y = 30; w = 376; h = 376 }
  'shader-after-unapplied'  = @{ src = 'Pasted image 20261201221740.png'; out = 'shader-after-unapplied.png';  x = 47; y = 7;  w = 376; h = 376 }
  'shader-after-applied'    = @{ src = 'Pasted image 20261201221806.png'; out = 'shader-after-applied.png';    x = 26; y = 12; w = 376; h = 376 }
}

$metadata = [ordered]@{}

foreach ($key in $copies.Keys) {
  $item = $copies[$key]
  $srcPath = Join-Path $sourceDir $item.src
  $dstPath = Join-Path $outDir $item.out
  Copy-Item -LiteralPath $srcPath -Destination $dstPath -Force
  $img = [System.Drawing.Image]::FromFile($dstPath)
  $url = "/clipping-mask/$($item.out)"
  $metadata[$key] = [ordered]@{
    src     = $url
    fullSrc = $url
    width   = $img.Width
    height  = $img.Height
  }
  $img.Dispose()
}

foreach ($key in $crops.Keys) {
  $item = $crops[$key]
  $srcPath = Join-Path $sourceDir $item.src
  $dstPath = Join-Path $outDir $item.out
  $srcBmp = [System.Drawing.Bitmap]::new($srcPath)
  $rect = [System.Drawing.Rectangle]::new($item.x, $item.y, $item.w, $item.h)
  $cropped = $srcBmp.Clone($rect, $srcBmp.PixelFormat)
  $cropped.Save($dstPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $cropped.Dispose()
  $srcBmp.Dispose()
  $url = "/clipping-mask/$($item.out)"
  $metadata[$key] = [ordered]@{
    src     = $url
    fullSrc = $url
    width   = $item.w
    height  = $item.h
  }
}

$json = $metadata | ConvertTo-Json -Depth 4
[System.IO.File]::WriteAllText($metaOut, "$json`n", [System.Text.UTF8Encoding]::new($false))
Write-Output "Prepared $($metadata.Count) Clipping Mask assets in $outDir"
