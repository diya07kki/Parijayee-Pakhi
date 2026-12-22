import { z } from "zod";

const nameField = z.string().trim().min(2, "Please enter your name.").max(100);
const emailField = z.string().trim().email("Enter a valid email address.").max(255);
const messageField = z.string().trim().min(10, "Please add a little more detail.").max(4000);
const websiteField = z.string().max(200).optional();

export const contactSubmissionSchema = z.object({
  name: nameField,
  email: emailField,
  subject: z.string().trim().min(2, "Please add a subject.").max(150),
  message: messageField,
  website: websiteField,
});

export const volunteerSubmissionSchema = z.object({
  name: nameField,
  email: emailField,
  interest: z.string().trim().min(2, "Please tell us how you would like to help.").max(150),
  message: messageField,
  website: websiteField,
});