// A certificate for https://localhost, made on this computer with Windows' own tools.
// Meta only accepts https redirect addresses, so the Instagram sign-in comes back through a small
// https listener (port 4443) that uses this certificate. It is trusted for the current Windows user,
// so the browser shows no warning.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { DATA_DIR } from './paths.ts';
import { decrypt, encrypt } from './secrets.ts';

const DIR = path.join(DATA_DIR, 'tls');
const PFX = path.join(DIR, 'localhost.pfx');
const PASS = path.join(DIR, 'localhost.pass');

const ps = (script: string) =>
  new Promise<string>((ok, fail) =>
    execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], { windowsHide: false, timeout: 120_000 }, (err, out, errOut) => (err ? fail(new Error(errOut || err.message)) : ok(out.trim()))),
  );

/** Creates (once) and returns the localhost certificate. */
export async function localhostCert(): Promise<{ pfx: Buffer; passphrase: string }> {
  if (fs.existsSync(PFX) && fs.existsSync(PASS)) return { pfx: fs.readFileSync(PFX), passphrase: decrypt(fs.readFileSync(PASS, 'utf8')) };
  fs.mkdirSync(DIR, { recursive: true });
  const passphrase = crypto.randomBytes(24).toString('base64url');
  const cer = path.join(DIR, 'localhost.cer');
  await ps(
    [
      `$ErrorActionPreference = 'Stop'`,
      `$c = New-SelfSignedCertificate -Subject 'CN=localhost' -CertStoreLocation 'Cert:\\CurrentUser\\My' -FriendlyName 'Publisher (localhost)' -NotAfter (Get-Date).AddYears(5) -KeyExportPolicy Exportable -KeyAlgorithm RSA -KeyLength 2048 -HashAlgorithm SHA256 -TextExtension @('2.5.29.17={text}DNS=localhost&IPAddress=127.0.0.1')`,
      `$p = ConvertTo-SecureString -String '${passphrase}' -Force -AsPlainText`,
      `Export-PfxCertificate -Cert $c -FilePath '${PFX}' -Password $p | Out-Null`,
      `Export-Certificate -Cert $c -FilePath '${cer}' | Out-Null`,
    ].join('; '),
  );
  fs.writeFileSync(PASS, encrypt(passphrase));
  return { pfx: fs.readFileSync(PFX), passphrase };
}

/** True when Windows already trusts the certificate for this user. */
export async function isTrusted(): Promise<boolean> {
  if (!fs.existsSync(path.join(DIR, 'localhost.cer'))) return false;
  const out = await ps(`$t = (Get-PfxCertificate -FilePath '${path.join(DIR, 'localhost.cer')}').Thumbprint; [bool](Get-ChildItem Cert:\\CurrentUser\\Root | Where-Object Thumbprint -eq $t)`).catch(() => 'False');
  return /true/i.test(out);
}

/** Adds the certificate to the user's trusted roots. Windows shows a "Security Warning" dialog to confirm. */
export function trust(): Promise<void> {
  // certutil shows Windows' own confirmation dialog (PowerShell's Import-Certificate can't from a background process).
  return new Promise((ok, fail) =>
    execFile('certutil.exe', ['-user', '-addstore', 'Root', path.join(DIR, 'localhost.cer')], { timeout: 180_000 }, (err, out) => (err ? fail(new Error(out || err.message)) : ok())),
  );
}
