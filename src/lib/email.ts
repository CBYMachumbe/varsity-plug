// Re-export from the new emails module for backwards-compatibility.
export {
  sendPasswordResetEmail,
  sendWelcomeEmail,
  sendPaymentConfirmationEmail,
  sendSubscriptionExpiryEmail,
  sendApplicationDeadlineEmail,
} from "./emails/send";
