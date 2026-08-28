/** A contact-form submission stored in MongoDB. */
export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

/** What the public contact form submits. */
export interface MessageDraft {
  name: string;
  email: string;
  message: string;
}
