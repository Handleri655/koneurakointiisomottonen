$img = "D:\koneurakointiisomottonen\site\public\images"
$g = Join-Path $img "gallery"

function CopyIfBad($src, $dest) {
  $need = -not (Test-Path $dest) -or ((Get-Item $dest).Length -lt 5000)
  if ($need) {
    Copy-Item $src $dest -Force
    Write-Host "Copied $src -> $dest"
  } else {
    Write-Host "OK $dest size=$((Get-Item $dest).Length)"
  }
}

CopyIfBad (Join-Path $g "Kotisivukuvia02720.jpg") (Join-Path $img "home-excavator.jpg")
CopyIfBad (Join-Path $g "Kotisivukuvia04220.jpg") (Join-Path $img "home-drill.jpg")
CopyIfBad (Join-Path $g "Kotisivukuvia08720.jpg") (Join-Path $img "home-truck.jpg")
CopyIfBad (Join-Path $g "Kotisivukuvia05620.jpg") (Join-Path $img "home-forest.jpg")
CopyIfBad (Join-Path $img "service-hero.jpg") (Join-Path $img "hero.jpg")

$favSrc = "D:\koneurakointiisomottonen\site\src\app\favicon.ico"
$favDest = "D:\koneurakointiisomottonen\site\public\favicon.ico"
if (Test-Path $favSrc) { Copy-Item $favSrc $favDest -Force }

Get-ChildItem $img -File | Select-Object Name, Length | Format-Table -AutoSize
