param(
  [string]$BaseUrl = "http://localhost:3000",
  [string]$OutputRoot = "docs/superpowers/reference/visual-diffs/2026-04-23",
  [double]$DesktopThreshold = 0.20,
  [double]$TabletThreshold = 0.24,
  [double]$MobileThreshold = 0.28
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

function Ensure-Directory {
  param([string]$Path)
  if (-not (Test-Path -LiteralPath $Path)) {
    New-Item -ItemType Directory -Path $Path -Force | Out-Null
  }
}

function Save-Crop {
  param(
    [System.Drawing.Bitmap]$SourceBitmap,
    [int]$X,
    [int]$Y,
    [int]$Width,
    [int]$Height,
    [string]$OutputPath
  )

  $rect = New-Object System.Drawing.Rectangle($X, $Y, $Width, $Height)
  $crop = $SourceBitmap.Clone($rect, $SourceBitmap.PixelFormat)
  try {
    $crop.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
  }
  finally {
    $crop.Dispose()
  }
}

function Resize-Bitmap {
  param(
    [System.Drawing.Bitmap]$SourceBitmap,
    [int]$TargetWidth,
    [int]$TargetHeight
  )

  $resized = New-Object System.Drawing.Bitmap($TargetWidth, $TargetHeight)
  $graphics = [System.Drawing.Graphics]::FromImage($resized)
  try {
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.DrawImage($SourceBitmap, 0, 0, $TargetWidth, $TargetHeight)
    return $resized
  }
  finally {
    $graphics.Dispose()
  }
}

function Compare-Bitmaps {
  param(
    [System.Drawing.Bitmap]$Actual,
    [System.Drawing.Bitmap]$Expected
  )

  if ($Actual.Width -ne $Expected.Width -or $Actual.Height -ne $Expected.Height) {
    throw "Bitmap dimensions must match before compare."
  }

  $width = $Actual.Width
  $height = $Actual.Height
  $pixelCount = [double]($width * $height)

  $sumNormalized = 0.0
  $changedPixels = 0
  $maxPixelDelta = 0.0

  for ($y = 0; $y -lt $height; $y++) {
    for ($x = 0; $x -lt $width; $x++) {
      $a = $Actual.GetPixel($x, $y)
      $b = $Expected.GetPixel($x, $y)

      $dr = [math]::Abs($a.R - $b.R)
      $dg = [math]::Abs($a.G - $b.G)
      $db = [math]::Abs($a.B - $b.B)

      $pixelDelta = ($dr + $dg + $db) / (255.0 * 3.0)
      $sumNormalized += $pixelDelta

      if ($pixelDelta -gt 0.08) {
        $changedPixels++
      }

      if ($pixelDelta -gt $maxPixelDelta) {
        $maxPixelDelta = $pixelDelta
      }
    }
  }

  $normalizedDiff = $sumNormalized / $pixelCount
  $similarity = 1.0 - $normalizedDiff
  $changedRatio = $changedPixels / $pixelCount

  return [pscustomobject]@{
    normalizedDiff = [math]::Round($normalizedDiff, 6)
    similarity = [math]::Round($similarity, 6)
    changedRatio = [math]::Round($changedRatio, 6)
    maxPixelDelta = [math]::Round($maxPixelDelta, 6)
  }
}

function Format-NullableNumber {
  param([object]$Value)
  if ($null -eq $Value) {
    return "N/A"
  }

  return [string]$Value
}

$targetBoardPath = Join-Path (Get-Location).Path "docs/superpowers/reference/2026-04-23-target-board.png"
if (-not (Test-Path -LiteralPath $targetBoardPath)) {
  throw "Target board missing: $targetBoardPath"
}

try {
  $null = Invoke-WebRequest -Uri $BaseUrl -UseBasicParsing -TimeoutSec 5
}
catch {
  throw "Cannot reach $BaseUrl. Please start the dev server first."
}

$moduleRects = @(
  @{ id = "01"; x = 0; y = 0; w = 384; h = 205 },
  @{ id = "02"; x = 384; y = 0; w = 384; h = 205 },
  @{ id = "03"; x = 768; y = 0; w = 384; h = 205 },
  @{ id = "04"; x = 1152; y = 0; w = 384; h = 205 },
  @{ id = "05"; x = 0; y = 205; w = 384; h = 205 },
  @{ id = "06"; x = 384; y = 205; w = 384; h = 205 },
  @{ id = "07"; x = 768; y = 205; w = 384; h = 205 },
  @{ id = "08"; x = 1152; y = 205; w = 384; h = 205 },
  @{ id = "09"; x = 0; y = 410; w = 384; h = 205 },
  @{ id = "10"; x = 384; y = 410; w = 384; h = 205 },
  @{ id = "11"; x = 768; y = 410; w = 384; h = 205 },
  @{ id = "12"; x = 1152; y = 410; w = 384; h = 205 },
  @{ id = "13"; x = 0; y = 615; w = 384; h = 205 },
  @{ id = "14"; x = 384; y = 615; w = 384; h = 205 },
  @{ id = "15"; x = 768; y = 615; w = 384; h = 205 },
  @{ id = "16"; x = 1152; y = 615; w = 384; h = 205 },
  @{ id = "17"; x = 0; y = 820; w = 768; h = 204 },
  @{ id = "18"; x = 768; y = 820; w = 768; h = 204 }
)

$routeMappings = @(
  @{ key = "home"; route = "/"; module = "01" },
  @{ key = "solutions"; route = "/solutions"; module = "05" },
  @{ key = "solution-detail"; route = "/solutions/sales-automation"; module = "06" },
  @{ key = "case-studies"; route = "/case-studies"; module = "07"; cropDesktopY = 0; cropDesktopHeight = 520; cropTabletY = 0; cropTabletHeight = 480; cropMobileY = 0; cropMobileHeight = 340 },
  @{ key = "case-detail"; route = "/case-studies/education-service-ops"; module = "08" },
  @{ key = "industries"; route = "/industries"; module = "09" },
  @{ key = "insights"; route = "/insights"; module = "10" },
  @{ key = "security"; route = "/security"; module = "11" },
  @{ key = "methodology"; route = "/methodology"; module = "12" },
  @{ key = "contact"; route = "/contact"; module = "13" },
  @{ key = "book"; route = "/book"; module = "13" },
  @{ key = "system-preview"; route = "/system-preview"; module = "14" }
)

$viewportConfigs = @(
  @{ key = "desktop"; width = 1536; height = 1024; filenameTag = "desktop-1536"; threshold = $DesktopThreshold },
  @{ key = "tablet"; width = 1024; height = 1365; filenameTag = "tablet-1024"; threshold = $TabletThreshold },
  @{ key = "mobile"; width = 390; height = 844; filenameTag = "mobile-390"; threshold = $MobileThreshold }
)

$outputRootAbs = Join-Path (Get-Location).Path $OutputRoot
$baselineDir = Join-Path $outputRootAbs "baseline-modules"
Ensure-Directory -Path $outputRootAbs
Ensure-Directory -Path $baselineDir

$actualDirs = @{}
foreach ($viewport in $viewportConfigs) {
  $dir = Join-Path $outputRootAbs ("live-" + $viewport.key)
  Ensure-Directory -Path $dir
  $actualDirs[$viewport.key] = $dir
}

$targetBoard = [System.Drawing.Bitmap]::FromFile($targetBoardPath)
try {
  foreach ($rect in $moduleRects) {
    $baselinePath = Join-Path $baselineDir "$($rect.id).png"
    Save-Crop -SourceBitmap $targetBoard -X $rect.x -Y $rect.y -Width $rect.w -Height $rect.h -OutputPath $baselinePath
  }
}
finally {
  $targetBoard.Dispose()
}

foreach ($viewport in $viewportConfigs) {
  foreach ($mapping in $routeMappings) {
    $url = "$BaseUrl$($mapping.route)"
    $outFile = Join-Path $actualDirs[$viewport.key] "$($mapping.key)-$($viewport.filenameTag).png"
    $cmd = "npx playwright screenshot --viewport-size `"$($viewport.width),$($viewport.height)`" --wait-for-timeout 1200 --timeout 60000 `"$url`" `"$outFile`""
    Write-Output "Capture [$($viewport.key)]: $url"
    & powershell -NoProfile -Command $cmd
  }
}

$qualityResults = @()
foreach ($mapping in $routeMappings) {
  $moduleId = $mapping.module
  $baselinePath = Join-Path $baselineDir "$moduleId.png"
  $baselineBitmap = [System.Drawing.Bitmap]::FromFile($baselinePath)

  try {
    $row = [ordered]@{
      route = $mapping.route
      routeKey = $mapping.key
      module = $moduleId
      desktopDiff = $null
      tabletDiff = $null
      mobileDiff = $null
      desktopSimilarity = $null
      tabletSimilarity = $null
      mobileSimilarity = $null
      desktopChangedRatio = $null
      tabletChangedRatio = $null
      mobileChangedRatio = $null
      desktopMaxPixelDelta = $null
      tabletMaxPixelDelta = $null
      mobileMaxPixelDelta = $null
      desktopPass = $false
      tabletPass = $false
      mobilePass = $false
      overallPass = $false
    }

    foreach ($viewport in $viewportConfigs) {
      $actualPath = Join-Path $actualDirs[$viewport.key] "$($mapping.key)-$($viewport.filenameTag).png"
      if (-not (Test-Path -LiteralPath $actualPath)) {
        continue
      }

      $actualBitmap = [System.Drawing.Bitmap]::FromFile($actualPath)
      try {
        $sourceBitmap = $actualBitmap
        $croppedActual = $null
        $viewportName = $viewport.key.Substring(0, 1).ToUpper() + $viewport.key.Substring(1)
        $cropYKey = "crop$($viewportName)Y"
        $cropHeightKey = "crop$($viewportName)Height"
        if ($mapping.ContainsKey($cropHeightKey)) {
          $cropY = 0
          if ($mapping.ContainsKey($cropYKey)) {
            $cropY = [int]$mapping[$cropYKey]
          }

          $cropHeight = [math]::Min([int]$mapping[$cropHeightKey], $actualBitmap.Height - $cropY)
          $cropRect = New-Object System.Drawing.Rectangle(0, $cropY, $actualBitmap.Width, $cropHeight)
          $croppedActual = $actualBitmap.Clone($cropRect, $actualBitmap.PixelFormat)
          $sourceBitmap = $croppedActual
        }

        $resizedActual = Resize-Bitmap -SourceBitmap $sourceBitmap -TargetWidth $baselineBitmap.Width -TargetHeight $baselineBitmap.Height
        try {
          $diff = Compare-Bitmaps -Actual $resizedActual -Expected $baselineBitmap
          $pass = $diff.normalizedDiff -le $viewport.threshold

          switch ($viewport.key) {
            "desktop" {
              $row.desktopDiff = $diff.normalizedDiff
              $row.desktopSimilarity = $diff.similarity
              $row.desktopChangedRatio = $diff.changedRatio
              $row.desktopMaxPixelDelta = $diff.maxPixelDelta
              $row.desktopPass = $pass
            }
            "tablet" {
              $row.tabletDiff = $diff.normalizedDiff
              $row.tabletSimilarity = $diff.similarity
              $row.tabletChangedRatio = $diff.changedRatio
              $row.tabletMaxPixelDelta = $diff.maxPixelDelta
              $row.tabletPass = $pass
            }
            "mobile" {
              $row.mobileDiff = $diff.normalizedDiff
              $row.mobileSimilarity = $diff.similarity
              $row.mobileChangedRatio = $diff.changedRatio
              $row.mobileMaxPixelDelta = $diff.maxPixelDelta
              $row.mobilePass = $pass
            }
          }
        }
        finally {
          $resizedActual.Dispose()
          if ($null -ne $croppedActual) {
            $croppedActual.Dispose()
          }
        }
      }
      finally {
        $actualBitmap.Dispose()
      }
    }

    $row.overallPass = $row.desktopPass -and $row.tabletPass -and $row.mobilePass
    $qualityResults += [pscustomobject]$row
  }
  finally {
    $baselineBitmap.Dispose()
  }
}

$desktopResults = @()
foreach ($item in $qualityResults) {
  $desktopResults += [pscustomobject]@{
    route = $item.route
    routeKey = $item.routeKey
    module = $item.module
    normalizedDiff = $item.desktopDiff
    similarity = $item.desktopSimilarity
    changedRatio = $item.desktopChangedRatio
    maxPixelDelta = $item.desktopMaxPixelDelta
    pass = $item.desktopPass
  }
}

$responsiveResults = @()
foreach ($mapping in $routeMappings) {
  $item = [ordered]@{
    route = $mapping.route
    routeKey = $mapping.key
    desktopCapture = $false
    desktopBytes = 0
    tabletCapture = $false
    tabletBytes = 0
    mobileCapture = $false
    mobileBytes = 0
    allCaptured = $false
  }

  foreach ($viewport in $viewportConfigs) {
    $file = Join-Path $actualDirs[$viewport.key] "$($mapping.key)-$($viewport.filenameTag).png"
    $exists = Test-Path -LiteralPath $file
    $bytes = 0
    if ($exists) {
      $bytes = (Get-Item -LiteralPath $file).Length
    }

    if ($viewport.key -eq "desktop") {
      $item.desktopCapture = $exists
      $item.desktopBytes = $bytes
    }
    elseif ($viewport.key -eq "tablet") {
      $item.tabletCapture = $exists
      $item.tabletBytes = $bytes
    }
    else {
      $item.mobileCapture = $exists
      $item.mobileBytes = $bytes
    }
  }

  $item.allCaptured = $item.desktopCapture -and $item.tabletCapture -and $item.mobileCapture
  $responsiveResults += [pscustomobject]$item
}

$desktopReportJsonPath = Join-Path $outputRootAbs "report-desktop.json"
$desktopReportMdPath = Join-Path $outputRootAbs "report-desktop.md"
$qualityReportJsonPath = Join-Path $outputRootAbs "report-quality.json"
$qualityReportMdPath = Join-Path $outputRootAbs "report-quality.md"
$responsiveReportJsonPath = Join-Path $outputRootAbs "report-responsive.json"
$responsiveReportMdPath = Join-Path $outputRootAbs "report-responsive.md"

$desktopSummary = [pscustomobject]@{
  generatedAt = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
  baseUrl = $BaseUrl
  threshold = $DesktopThreshold
  total = $desktopResults.Count
  passed = @($desktopResults | Where-Object { $_.pass }).Count
  failed = @($desktopResults | Where-Object { -not $_.pass }).Count
  items = $desktopResults
}

$desktopSummary | ConvertTo-Json -Depth 5 | Set-Content -Path $desktopReportJsonPath -Encoding UTF8

$desktopMdLines = @()
$desktopMdLines += "# Visual Compare Report (Desktop)"
$desktopMdLines += ""
$desktopMdLines += "- Base URL: $BaseUrl"
$desktopMdLines += "- Threshold (normalizedDiff <=): $DesktopThreshold"
$desktopMdLines += "- Generated At: $($desktopSummary.generatedAt)"
$desktopMdLines += "- Total: $($desktopSummary.total), Passed: $($desktopSummary.passed), Failed: $($desktopSummary.failed)"
$desktopMdLines += ""
$desktopMdLines += "| route | module | normalizedDiff | similarity | changedRatio | pass |"
$desktopMdLines += "| --- | --- | ---: | ---: | ---: | --- |"

foreach ($item in $desktopResults) {
  $desktopMdLines += "| $($item.route) | $($item.module) | $(Format-NullableNumber -Value $item.normalizedDiff) | $(Format-NullableNumber -Value $item.similarity) | $(Format-NullableNumber -Value $item.changedRatio) | $($item.pass) |"
}

$desktopMdLines -join "`r`n" | Set-Content -Path $desktopReportMdPath -Encoding UTF8

$qualitySummary = [pscustomobject]@{
  generatedAt = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
  baseUrl = $BaseUrl
  thresholds = [pscustomobject]@{
    desktop = $DesktopThreshold
    tablet = $TabletThreshold
    mobile = $MobileThreshold
  }
  total = $qualityResults.Count
  passed = @($qualityResults | Where-Object { $_.overallPass }).Count
  failed = @($qualityResults | Where-Object { -not $_.overallPass }).Count
  desktopPass = @($qualityResults | Where-Object { $_.desktopPass }).Count
  tabletPass = @($qualityResults | Where-Object { $_.tabletPass }).Count
  mobilePass = @($qualityResults | Where-Object { $_.mobilePass }).Count
  items = $qualityResults
}

$qualitySummary | ConvertTo-Json -Depth 6 | Set-Content -Path $qualityReportJsonPath -Encoding UTF8

$qualityMdLines = @()
$qualityMdLines += "# Visual Compare Report (Quality, Desktop + Tablet + Mobile)"
$qualityMdLines += ""
$qualityMdLines += "- Base URL: $BaseUrl"
$qualityMdLines += "- Thresholds: desktop <= $DesktopThreshold, tablet <= $TabletThreshold, mobile <= $MobileThreshold"
$qualityMdLines += "- Generated At: $($qualitySummary.generatedAt)"
$qualityMdLines += "- Total: $($qualitySummary.total), Overall Passed: $($qualitySummary.passed), Overall Failed: $($qualitySummary.failed)"
$qualityMdLines += "- Viewport Pass Count: desktop $($qualitySummary.desktopPass), tablet $($qualitySummary.tabletPass), mobile $($qualitySummary.mobilePass)"
$qualityMdLines += ""
$qualityMdLines += "| route | module | desktopDiff | tabletDiff | mobileDiff | desktopPass | tabletPass | mobilePass | overallPass |"
$qualityMdLines += "| --- | --- | ---: | ---: | ---: | --- | --- | --- | --- |"

foreach ($item in $qualityResults) {
  $qualityMdLines += "| $($item.route) | $($item.module) | $(Format-NullableNumber -Value $item.desktopDiff) | $(Format-NullableNumber -Value $item.tabletDiff) | $(Format-NullableNumber -Value $item.mobileDiff) | $($item.desktopPass) | $($item.tabletPass) | $($item.mobilePass) | $($item.overallPass) |"
}

$qualityMdLines -join "`r`n" | Set-Content -Path $qualityReportMdPath -Encoding UTF8

$responsiveSummary = [pscustomobject]@{
  generatedAt = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
  baseUrl = $BaseUrl
  viewports = @(
    "desktop-1536x1024",
    "tablet-1024x1365",
    "mobile-390x844"
  )
  totalRoutes = $responsiveResults.Count
  fullyCapturedRoutes = @($responsiveResults | Where-Object { $_.allCaptured }).Count
  items = $responsiveResults
}

$responsiveSummary | ConvertTo-Json -Depth 5 | Set-Content -Path $responsiveReportJsonPath -Encoding UTF8

$responsiveMdLines = @()
$responsiveMdLines += "# Responsive Capture Report"
$responsiveMdLines += ""
$responsiveMdLines += "- Base URL: $BaseUrl"
$responsiveMdLines += "- Generated At: $($responsiveSummary.generatedAt)"
$responsiveMdLines += "- Total Routes: $($responsiveSummary.totalRoutes)"
$responsiveMdLines += "- Fully Captured Routes: $($responsiveSummary.fullyCapturedRoutes)"
$responsiveMdLines += "- Viewports: desktop-1536x1024 / tablet-1024x1365 / mobile-390x844"
$responsiveMdLines += ""
$responsiveMdLines += "| route | desktop | desktopBytes | tablet | tabletBytes | mobile | mobileBytes | allCaptured |"
$responsiveMdLines += "| --- | --- | ---: | --- | ---: | --- | ---: | --- |"

foreach ($item in $responsiveResults) {
  $responsiveMdLines += "| $($item.route) | $($item.desktopCapture) | $($item.desktopBytes) | $($item.tabletCapture) | $($item.tabletBytes) | $($item.mobileCapture) | $($item.mobileBytes) | $($item.allCaptured) |"
}

$responsiveMdLines -join "`r`n" | Set-Content -Path $responsiveReportMdPath -Encoding UTF8

Write-Output "Report Desktop JSON: $desktopReportJsonPath"
Write-Output "Report Desktop MD: $desktopReportMdPath"
Write-Output "Report Quality JSON: $qualityReportJsonPath"
Write-Output "Report Quality MD: $qualityReportMdPath"
Write-Output "Report Responsive JSON: $responsiveReportJsonPath"
Write-Output "Report Responsive MD: $responsiveReportMdPath"
