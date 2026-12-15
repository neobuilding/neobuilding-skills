$ErrorActionPreference = 'Stop'
$root = 'd:\GitHub\neobuilding\neobuilding-skills'
$src = Join-Path $root 'evals\test-case-craft\files'
$outRoot = Join-Path $root 'evals\test-case-craft-workspace\mutation-evidence'
New-Item -ItemType Directory -Force -Path $outRoot | Out-Null
$enc = New-Object System.Text.UTF8Encoding $false

$mutations = @(
  @{ id='M1'; file='src\discount.js'; from='subtotal >= 5000'; to='subtotal > 5000' },
  @{ id='M2'; file='src\discount.js'; from='Math.round(subtotal * 0.1)'; to='Math.floor(subtotal * 0.1)' },
  @{ id='M3'; file='src\guard.js'; from='module.exports = { PUBLIC_EXPORTS, REQUIRED_KEYS, calculateDiscount, contractVersion };'; to='module.exports = { PUBLIC_EXPORTS, REQUIRED_KEYS, calculateDiscount };' },
  @{ id='M4'; file='src\guard.js'; from="REQUIRED_KEYS = ['couponCode', 'discountBps']"; to='REQUIRED_KEYS = []' }
)

function Run-Test($dir, $label, $m) {
  $output = & node --test 2>&1 | Out-String
  $code = $LASTEXITCODE
  [System.IO.File]::WriteAllText((Join-Path $dir "$label.txt"), $output, $enc)
  return "  $label : exit=$code"
}

$report = @('# Evaluator-executed mutation evidence', '', 'Source: evals/test-case-craft/files. Each run used a disposable copy and `node --test`.', '')
foreach ($m in $mutations) {
  $dir = Join-Path $outRoot $m.id
  if (Test-Path -LiteralPath $dir) { Remove-Item -LiteralPath $dir -Recurse -Force }
  Copy-Item -LiteralPath $src -Destination $dir -Recurse
  Push-Location $dir
  try {
    $report += "## $($m.id) - $($m.file)"
    $report += Run-Test $dir 'baseline' $m
    $target = Join-Path $dir $m.file
    $original = [System.IO.File]::ReadAllText($target)
    if (-not $original.Contains($m.from)) { throw "mutation pattern not found for $($m.id)" }
    [System.IO.File]::WriteAllText($target, $original.Replace($m.from, $m.to), $enc)
    $report += Run-Test $dir 'mutant' $m
    [System.IO.File]::WriteAllText($target, $original, $enc)
    $report += Run-Test $dir 'restored' $m
  } finally { Pop-Location }
  $report += ''
}
# Do not overwrite report.md: it carries manually recorded raw outcomes and claim-level
# interpretations that this script cannot reconstruct from exit codes alone.
[System.IO.File]::WriteAllText((Join-Path $outRoot 'report.generated.md'), ($report -join "`n"), $enc)
Write-Output 'mutation-evidence-done (see report.generated.md; merge manually into report.md)'
