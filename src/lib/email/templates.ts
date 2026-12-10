import { formatGbp } from "@/lib/money";
import type { Order } from "@/lib/db/types";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function orderReadyEmail(order: Order, orderUrl: string, qrSrc: string) {
  const subject = `Your eSIM is ready: ${order.planName}`;
  const html = `<!doctype html><html><body style="margin:0;background:#F8F6FC;font-family:Arial,Helvetica,sans-serif;color:#1d1530">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:12px;overflow:hidden;max-width:560px">
<tr><td style="background:#3F2A78;color:#fff;padding:20px 24px;font-size:22px;font-weight:bold">eSIM <span style="color:#5EE6C9">Mom</span></td></tr>
<tr><td style="padding:24px">
<h1 style="font-size:20px;margin:0 0 8px">Your eSIM is ready</h1>
<p style="margin:0 0 16px;color:#4a4060">${esc(order.planName)} · ${formatGbp(order.amountPence)}</p>
<p style="text-align:center;margin:16px 0"><img src="${qrSrc}" width="240" height="240" alt="eSIM QR code"></p>
<p style="font-size:14px;color:#4a4060;text-align:center;margin:0 0 20px">Scan this from <b>another screen</b> with your phone camera,<br>or open the link below on your phone to install.</p>
<h2 style="font-size:16px;margin:0 0 8px">Install in 2 minutes</h2>
<ol style="padding-left:20px;margin:0 0 16px;line-height:1.6">
<li><b>iPhone:</b> Settings → Mobile Service → Add eSIM → Use QR Code.</li>
<li><b>Android:</b> Settings → Connections / Network → SIM manager → Add eSIM → Scan QR code.</li>
<li>Turn <b>Data Roaming ON</b> for the eSIM line when you land.</li>
</ol>
<p style="font-size:13px;color:#4a4060;margin:0 0 4px">Manual install (if you can't scan):</p>
<p style="font-size:13px;margin:0 0 4px">SM-DP+ address: <code>${esc(order.smdpAddress ?? "")}</code></p>
<p style="font-size:13px;margin:0 0 16px">Activation code: <code>${esc(order.activationCode ?? "")}</code></p>
<p style="margin:0 0 20px"><a href="${orderUrl}" style="display:inline-block;background:#18B89A;color:#fff;text-decoration:none;padding:12px 18px;border-radius:8px;font-weight:bold">View your eSIM online</a></p>
<p style="font-size:12px;color:#7a7090;margin:0">Order ${order.id.slice(0, 8).toUpperCase()} · ICCID ${esc(order.iccid ?? "")}<br>Tip: install before you fly, on Wi-Fi. The plan starts when the eSIM first connects at your destination.</p>
</td></tr></table></td></tr></table></body></html>`;
  const text = `Your eSIM is ready: ${order.planName}\n\nView it and install: ${orderUrl}\n\nSM-DP+ address: ${order.smdpAddress}\nActivation code: ${order.activationCode}\n`;
  return { subject, html, text };
}
