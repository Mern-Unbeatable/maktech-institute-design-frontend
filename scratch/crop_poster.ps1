Add-Type -AssemblyName System.Drawing

$inputPath = "E:\maktech-institute-design\public\video-poster.jpg"
$outputPath = "E:\maktech-institute-design\public\video-poster.jpg"

$srcBmp = [System.Drawing.Bitmap]::FromFile($inputPath)
$width = $srcBmp.Width
$height = $srcBmp.Height

Write-Host "Original Width: $width, Height: $height"

$minX = $width
$maxX = 0
$minY = $height
$maxY = 0

for ($y = 0; $y -lt $height; $y++) {
    for ($x = 0; $x -lt $width; $x++) {
        $p = $srcBmp.GetPixel($x, $y)
        # Background is white/off-white (R>245, G>245, B>245)
        if ($p.R -lt 240 -or $p.G -lt 240 -or $p.B -lt 240) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}

Write-Host "Found bounds: minX=$minX, minY=$minY, maxX=$maxX, maxY=$maxY"
$cropW = $maxX - $minX + 1
$cropH = $maxY - $minY + 1
Write-Host "Cropped dimensions: $cropW x $cropH"

$rect = New-Object System.Drawing.Rectangle($minX, $minY, $cropW, $cropH)
$croppedBmp = $srcBmp.Clone($rect, $srcBmp.PixelFormat)

$srcBmp.Dispose()

$tempPath = "E:\maktech-institute-design\public\video-poster-cropped.jpg"
$croppedBmp.Save($tempPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$croppedBmp.Dispose()

Move-Item -Path $tempPath -Destination $inputPath -Force
Write-Host "Successfully replaced video-poster.jpg with cropped image!"

