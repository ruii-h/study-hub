# Crops question / answer screenshots for the IS1704 past-year papers (crops.txt) into public/papers/ctp/.
# $pages = folder holding <paper>/pNN.png page renders (1400px wide). y values are on a 0-495 page-height scale.
param($pages, $out)
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System; using System.Drawing; using System.Drawing.Imaging; using System.Runtime.InteropServices;
public static class Crop {
  public static Bitmap Cut(string file, double y0, double y1, bool dropHeading) {
    using (var src = new Bitmap(file)) {
      int W = src.Width, H = src.Height;
      var d = src.LockBits(new Rectangle(0, 0, W, H), ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
      var px = new byte[d.Stride * H]; Marshal.Copy(d.Scan0, px, 0, px.Length); src.UnlockBits(d);
      Func<int,int,bool> ink = (x, y) => { int i = y * d.Stride + x * 4; return px[i + 3] > 40 && (px[i] + px[i+1] + px[i+2]) < 690; };
      // a row is "blank" when only thin vertical box borders cross it
      Func<int,bool> blank = y => { int n = 0; for (int x = 0; x < W; x++) if (ink(x, y)) n++; return n <= 12; };
      Func<double,int> snap = v => { int c = Math.Max(0, Math.Min(H - 1, (int)(v / 495.0 * H)));
        for (int k = 0; k < 40; k++) { if (c - k >= 0 && blank(c - k)) return c - k; if (c + k < H && blank(c + k)) return c + k; } return c; };
      int top = snap(y0), bot = snap(y1);
      if (dropHeading) { while (top < bot && blank(top)) top++; while (top < bot && !blank(top)) top++;
        Func<int,bool> empty = y => { for (int x = 0; x < W; x++) if (ink(x, y)) return false; return true; };
        for (int k = 0; k < 20 && !empty(top); k++) top++; }  // drops the "Question N" heading and its descenders: the app card already shows it
      int l = W, r = 0, t = bot, b = top;
      for (int y = top; y < bot; y++) for (int x = 0; x < W; x++) if (ink(x, y)) { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y; }
      int pad = 10; l = Math.Max(0, l - pad); r = Math.Min(W - 1, r + pad); t = Math.Max(0, t - pad); b = Math.Min(H - 1, b + pad);
      var dst = new Bitmap(r - l + 1, b - t + 1, PixelFormat.Format24bppRgb);
      using (var g = Graphics.FromImage(dst)) { g.Clear(Color.White); g.DrawImage(src, new Rectangle(0, 0, dst.Width, dst.Height), new Rectangle(l, t, dst.Width, dst.Height), GraphicsUnit.Pixel); }
      var o = dst.LockBits(new Rectangle(0, 0, dst.Width, dst.Height), ImageLockMode.ReadWrite, PixelFormat.Format24bppRgb);
      var q = new byte[o.Stride * dst.Height]; Marshal.Copy(o.Scan0, q, 0, q.Length);
      for (int i = 0; i < q.Length; i++) q[i] = (byte)(((q[i] + 25) / 51) * 51);  // fewer shades = much smaller PNG
      Marshal.Copy(q, 0, o.Scan0, q.Length); dst.UnlockBits(o);
      return dst;
    }
  }
}
'@
New-Item -ItemType Directory -Force $out | Out-Null
foreach ($line in Get-Content "$PSScriptRoot\crops.txt") {
  if (-not $line.Trim() -or $line.StartsWith('#')) { continue }
  $name, $segs = $line -split '\s+', 2
  $k = 0
  $drop = $name.EndsWith('!'); $name = $name.TrimEnd('!')
  foreach ($seg in ($segs -split '\s+' | ? { $_ })) {
    $paper, $page, $a, $b = $seg -split ':'
    $k++
    $bmp = [Crop]::Cut(("{0}\{1}\p{2:d2}.png" -f $pages, $paper, [int]$page), [double]$a, [double]$b, ($drop -and $k -eq 1))
    $bmp.Save("$out\$name-$k.png", [System.Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
  }
}
