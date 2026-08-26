$dest = "D:\koneurakointiisomottonen\site\public\images"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
New-Item -ItemType Directory -Force -Path "$dest\gallery" | Out-Null

$base = "https://de.cdn-website.com/6fa55a77c29642959cadd30f8aed7b21/dms3rep/multi"

$files = @{
  "logo.png" = "$base/Koneurakointi+ja+Kuljetus+J+Isomottonen+Oy+logo.png"
  "logo-mark.png" = "$base/Koneurakointi+ja+Kuljetus+J+Isomottonen+Oy+logo+57.png"
  "hero.jpg" = "$base/hero.jpg"
  "bg.jpg" = "$base/bg.jpg"
  "kuljettajapolku.jpg" = "$base/kuljettajapolku.jpg"
}

# Original gallery filenames from the live site
$gallery = @(
  "Koneita00220.jpg","Koneita00420.jpg","Koneita01420.jpg",
  "Kotisivukuvia00320.jpg","Kotisivukuvia00520.jpg","Kotisivukuvia00620.jpg",
  "Kotisivukuvia00820.jpg","Kotisivukuvia01020.jpg","Kotisivukuvia01420.jpg",
  "Kotisivukuvia01520.jpg","Kotisivukuvia02120.jpg","Kotisivukuvia02720.jpg",
  "Kotisivukuvia03520.jpg","Kotisivukuvia03720.jpg","Kotisivukuvia04020.jpg",
  "Kotisivukuvia04120.jpg","Kotisivukuvia04220.jpg","Kotisivukuvia04520.jpg",
  "Kotisivukuvia04720.jpg","Kotisivukuvia05420.jpg","Kotisivukuvia05620.jpg",
  "Kotisivukuvia05720.jpg","Kotisivukuvia06020.jpg","Kotisivukuvia06120.jpg",
  "Kotisivukuvia06320.jpg","Kotisivukuvia07020.jpg","Kotisivukuvia07220.jpg",
  "Kotisivukuvia07520.jpg","Kotisivukuvia07720.jpg","Kotisivukuvia07820.jpg",
  "Kotisivukuvia08020.jpg","Kotisivukuvia08720.jpg","Kotisivukuvia08820.jpg",
  "Kotisivukuvia09020.jpg"
)

foreach ($pair in $files.GetEnumerator()) {
  $out = Join-Path $dest $pair.Key
  Write-Host "Downloading $($pair.Key)"
  curl.exe -sL $pair.Value -o $out
}

foreach ($name in $gallery) {
  $url = "$base/$name"
  $out = Join-Path "$dest\gallery" $name
  Write-Host "Downloading $name"
  curl.exe -sL $url -o $out
}

# Facebook-origin hero photos used on service pages
curl.exe -sL "$base/36606392_2256979670983272_5390482860433997824_o.jpg" -o "$dest\service-hero.jpg"
curl.exe -sL "$base/13599927_1411273782220536_8513206595382015109_n.jpg" -o "$dest\service-alt.jpg"

Get-ChildItem $dest -Recurse -File | Select-Object FullName, Length | Format-Table -AutoSize
