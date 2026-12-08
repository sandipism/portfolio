import { profile } from "@/data/profile";

// The site is static (GitHub Pages), so the form posts to a hosted
// form-delivery service that emails the message to the owner's inbox.
//
// Set the endpoint at build time with the repository variable
// CONTACT_FORM_ENDPOINT (Settings → Secrets and variables → Actions →
// Variables); the deploy workflow passes it as NEXT_PUBLIC_CONTACT_FORM_ENDPOINT.
// Formspree example: https://formspree.io/f/<your-form-id>
//
// An endpoint URL is not a secret (it ships in the page and is protected by
// the service's own spam filtering and rate limits), so a repository variable
// is the right place for it, not a secret.
//
// Until an endpoint is configured the form falls back to opening the
// visitor's mail app (mailto) and says so honestly.
export const contactFormConfig = {
  recipient: profile.email,
  endpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "",
};
