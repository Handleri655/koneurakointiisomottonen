$pages = @(
  "https://www.koneurakointiisomottonen.com/",
  "https://www.koneurakointiisomottonen.com/maanrakennus",
  "https://www.koneurakointiisomottonen.com/maansiirto-ja-kiviainekset",
  "https://www.koneurakointiisomottonen.com/kuljetukset",
  "https://www.koneurakointiisomottonen.com/louhinta",
  "https://www.koneurakointiisomottonen.com/kuvagalleria",
  "https://www.koneurakointiisomottonen.com/yhteystiedot"
)

$all = New-Object System.Collections.Generic.HashSet[string]
foreach ($url in $pages) {
  $tmp = Join-Path $env:TEMP ("iso-" + [Guid]::NewGuid().ToString() + ".html")
  curl.exe -sL $url -A "Mozilla/5.0" -o $tmp
  $html = Get-Content -Raw $tmp
  $found = [regex]::Matches($html, 'https://(?:le-)?de\.cdn-website\.com/[^"\\\s<>]+')
  foreach ($m in $found) { [void]$all.Add($m.Value) }
  Remove-Item $tmp -ErrorAction SilentlyContinue
  Write-Host ("Fetched " + $url)
}

$all | Sort-Object | Out-File -Encoding utf8 "D:\koneurakointiisomottonen\scripts\image-urls.txt"
Write-Host ("Unique URLs: " + $all.Count)
$all | Sort-Object
