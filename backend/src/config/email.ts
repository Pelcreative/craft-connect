import { env } from "./env.js";

type EmailInput = {
  to: string;
  subject: string;
  html: string;
};

function parseSender(value: string) {
  const match = value.match(/^\s*(.*?)\s*<([^>]+)>\s*$/);

  if (match) {
    return {
      name: match[1] || "CRAFTINET",
      email: match[2],
    };
  }

  return {
    name: "CRAFTINET",
    email: value.trim(),
  };
}

export async function sendEmail({ to, subject, html }: EmailInput) {
  const sender = parseSender(env.EMAIL_FROM);
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "api-key": env.BREVO_API_KEY,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      sender,
      to: [{ email: to }],
      subject,
      htmlContent: html,
    }),
  });

  if (response.ok) {
    return;
  }

  const details = await response.text();
  throw new Error(`Brevo email request failed (${response.status}): ${details}`);
}
