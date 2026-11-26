try {
    $taskRoot = [System.IO.Path]::GetFullPath($PSScriptRoot)
    $taskIndexPath = Join-Path $taskRoot 'index.html'
    if (-not (Test-Path -LiteralPath $taskIndexPath -PathType Leaf)) { throw 'Copy these files into your disease-biology-class repository folder first, then run apply-icons.cmd there.' }
    $taskEncoding = [System.Text.UTF8Encoding]::new($false)
    $taskHtml = [System.IO.File]::ReadAllText($taskIndexPath)
    $taskHtml = [regex]::Replace($taskHtml, '\s*<link\b[^>]*rel="(?:icon|apple-touch-icon|manifest)"[^>]*>', '')
    $taskLinks = @'
<link rel="icon" href="./icons/icon-32.png?v=user-selected-20261126" type="image/png">
<link rel="icon" href="./icons/icon-192.png?v=user-selected-20261126" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="./icons/apple-touch-icon.png?v=user-selected-20261126">
<link rel="manifest" href="./manifest.webmanifest?v=user-selected-20261126">
'@
    if ($taskHtml -notmatch 'brand-icons\.css') { $taskLinks += "`n<link rel=`"stylesheet`" href=`"./brand-icons.css?v=user-selected-20261126`">`n" }
    if ($taskHtml -notmatch '</head>') { throw 'No closing head tag was found. The existing index.html was not changed.' }
    $taskHtml = $taskHtml.Replace('</head>', "$taskLinks`n</head>")
    $taskHtml = $taskHtml.Replace('<div class="boot-mark">生</div>', '<div class="boot-mark"><img src="./icons/icon-192.png" alt=""></div>')
    [System.IO.File]::WriteAllText($taskIndexPath, $taskHtml, $taskEncoding)
    $taskManifestPath = Join-Path $taskRoot 'manifest.webmanifest'
    if (Test-Path -LiteralPath $taskManifestPath -PathType Leaf) { $taskManifest = [System.IO.File]::ReadAllText($taskManifestPath) | ConvertFrom-Json }
    else { $taskManifest = [pscustomobject]@{ id='./'; name='疾病的生物学基础'; short_name='疾病基础'; lang='zh-CN'; start_url='./#home'; scope='./'; display='standalone'; background_color='#f7f6f2'; theme_color='#18384b' } }
    $taskIcons = @(
        @{ src='./icons/icon-192.png'; sizes='192x192'; type='image/png'; purpose='any' },
        @{ src='./icons/icon-512.png'; sizes='512x512'; type='image/png'; purpose='any' },
        @{ src='./icons/maskable-512.png'; sizes='512x512'; type='image/png'; purpose='maskable' }
    )
    $taskManifest | Add-Member -NotePropertyName icons -NotePropertyValue $taskIcons -Force
    [System.IO.File]::WriteAllText($taskManifestPath, ($taskManifest | ConvertTo-Json -Depth 12), $taskEncoding)
    $taskWorkerPath = Join-Path $taskRoot 'sw.js'
    if (Test-Path -LiteralPath $taskWorkerPath -PathType Leaf) {
        $taskWorkerText = [System.IO.File]::ReadAllText($taskWorkerPath)
        $taskWorkerText = [regex]::Replace($taskWorkerText, "(const\s+(?:CACHE|NAME|CACHE_NAME)\s*=\s*')([^']+)(';)", {
            param($taskMatch)
            $taskCacheBase = [regex]::Replace($taskMatch.Groups[2].Value, '-usericons-[a-z0-9]+$', '')
            $taskMatch.Groups[1].Value + $taskCacheBase + '-usericons-20261126' + $taskMatch.Groups[3].Value
        })
        [System.IO.File]::WriteAllText($taskWorkerPath, $taskWorkerText, $taskEncoding)
    }
    Write-Host 'Icon links updated. Existing script references, questions, account and sync settings were preserved. Commit and Push in GitHub Desktop.' -ForegroundColor Green
}
catch { Write-Host $_.Exception.Message -ForegroundColor Red; exit 1 }
