$out = Join-Path $env:TEMP "isomottonen.html"
curl.exe -sL "https://www.koneurakointiisomottonen.com/" -A "Mozilla/5.0" -o $out
Write-Host ("HTML bytes: " + (Get-Item $out).Length)
$html = Get-Content -Raw $out
$matches = [regex]::Matches($html, 'https://static\.wixstatic\.com/[^"\\\s]+')
$urls = $matches | ForEach-Object { $_.Value } | Sort-Object -Unique
Write-Host ("Image-like URLs: " + $urls.Count)
$urls | Select-Object -First 60
