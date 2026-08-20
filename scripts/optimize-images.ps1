Add-Type -AssemblyName System.Drawing

$images = Get-ChildItem "public/images/*.jpg"

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 82L)

foreach ($imgFile in $images) {
    $tempPath = "$($imgFile.FullName).tmp"
    $img = [System.Drawing.Image]::FromFile($imgFile.FullName)
    
    # Save optimized copy to temp
    $img.Save($tempPath, $codec, $encoderParams)
    $img.Dispose()
    
    $origSize = $imgFile.Length
    $newSize = (Get-Item $tempPath).Length
    
    # Replace original with optimized version
    Move-Item -Path $tempPath -Destination $imgFile.FullName -Force
    
    $origKb = [math]::Round($origSize / 1KB, 1)
    $newKb = [math]::Round($newSize / 1KB, 1)
    $savings = [math]::Round((1 - ($newSize / $origSize)) * 100, 1)
    Write-Host "Optimized $($imgFile.Name): ${origKb}KB -> ${newKb}KB (${savings}% savings)"
}
