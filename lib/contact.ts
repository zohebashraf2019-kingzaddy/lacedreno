import { inquiryTypes } from "./site";

export type ContactFields = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  inquiry: string;
  message: string;
  consent: boolean;
};
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

/** Shared by the form and the API so both enforce the same rules. */
export function validateContact(f: ContactFields): ContactErrors {
  const e: ContactErrors = {};
  if (!f.firstName) e.firstName = "Enter your first name.";
  else if (f.firstName.length > 60) e.firstName = "Use 60 characters or fewer.";
  if (!f.lastName) e.lastName = "Enter your last name.";
  else if (f.lastName.length > 60) e.lastName = "Use 60 characters or fewer.";
  if (!f.email) e.email = "Enter your email address.";
  else if (f.email.length > 200 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(f.email))
    e.email = "Enter an email like name@example.com.";
  if (f.phone && (f.phone.length > 30 || f.phone.replace(/\D/g, "").length < 10))
    e.phone = "Enter a 10-digit phone number, or leave this blank.";
  if (!(inquiryTypes as readonly string[]).includes(f.inquiry)) e.inquiry = "Choose what this is about.";
  if (f.message.length < 10) e.message = "Write at least 10 characters so we can help.";
  else if (f.message.length > 3000) e.message = "Keep your message under 3,000 characters.";
  if (!f.consent) e.consent = "Check this box so we can reply to you.";
  return e;
}
