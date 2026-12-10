import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { Resend } from "resend";
import { config, isResendEnabled } from "@/lib/config";

type Mail = { to: string; subject: string; html: string; text: string; attachments?: { filename: string; content: Buffer; contentId?: string }[] };

/** Sends with Resend when RESEND_API_KEY is set; otherwise writes the email to .data/outbox/ for local testing. */
export async function sendEmail(mail: Mail): Promise<void> {
  if (isResendEnabled()) {
    const resend = new Resend(config.email.resendKey);
    const { error } = await resend.emails.send({
      from: config.email.from,
      to: mail.to,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
      attachments: mail.attachments?.map((a) => ({ filename: a.filename, content: a.content, contentId: a.contentId })),
    });
    if (error) throw new Error(`Resend: ${error.message}`);
    return;
  }
  const dir = path.join(process.cwd(), ".data", "outbox");
  await fs.mkdir(dir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  let html = mail.html;
  for (const a of mail.attachments ?? []) {
    if (a.contentId) html = html.replaceAll(`cid:${a.contentId}`, `data:image/png;base64,${a.content.toString("base64")}`);
  }
  await fs.writeFile(path.join(dir, `${stamp}.html`), `<!-- to: ${mail.to} | subject: ${mail.subject} -->\n${html}`);
  console.log(`[email] (outbox) to=${mail.to} subject="${mail.subject}"`);
}
