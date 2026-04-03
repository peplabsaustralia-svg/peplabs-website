export type ValidatedContactSubmission = {
  name: string;
  email: string;
  topic: "fit" | "order" | "wholesale" | "other";
  subject: string;
  message: string;
  orderNumber?: string;
  slabType?: string;
};

export type ValidatedNewsletterSubmission = {
  email: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedTopics = new Set(["fit", "order", "wholesale", "other"]);

function normalizeString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

export function validateContactSubmission(payload: unknown): {
  data?: ValidatedContactSubmission;
  error?: string;
} {
  if (!payload || typeof payload !== "object") {
    return { error: "Invalid request body." };
  }

  const body = payload as Record<string, unknown>;

  const name = normalizeString(body.name, 120);
  const email = normalizeString(body.email, 160).toLowerCase();
  const topic = normalizeString(body.topic, 40) as ValidatedContactSubmission["topic"];
  const subject = normalizeString(body.subject, 160);
  const message = normalizeString(body.message, 5000);
  const orderNumber = normalizeString(body.orderNumber, 80);
  const slabType = normalizeString(body.slabType, 80);

  if (!name || !email || !topic || !subject || !message) {
    return { error: "Please complete all required fields." };
  }

  if (!emailPattern.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  if (!allowedTopics.has(topic)) {
    return { error: "Please choose a valid topic." };
  }

  return {
    data: {
      name,
      email,
      topic,
      subject,
      message,
      orderNumber: orderNumber || undefined,
      slabType: slabType || undefined,
    },
  };
}

export function validateNewsletterSubmission(payload: unknown): {
  data?: ValidatedNewsletterSubmission;
  error?: string;
} {
  if (!payload || typeof payload !== "object") {
    return { error: "Invalid request body." };
  }

  const body = payload as Record<string, unknown>;
  const email = normalizeString(body.email, 160).toLowerCase();

  if (!email) {
    return { error: "Please enter your email address." };
  }

  if (!emailPattern.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  return {
    data: {
      email,
    },
  };
}
