export interface MailOptions {
  to: string;
  subject: string;
  html: string;
}

export const welcomeTemplate = (name: string): MailOptions => ({
  to: '',
  subject: 'Welcome to MedByKalypto',
  html: `<h2>Welcome, ${name}!</h2><p>Your account has been created successfully.</p>`,
});

export const otpTemplate = (otp: string): MailOptions => ({
  to: '',
  subject: 'Your OTP Code',
  html: `<h2>Your OTP</h2><p>Use this code to verify your account: <strong>${otp}</strong></p><p>Expires in 10 minutes.</p>`,
});

export const passwordResetTemplate = (resetLink: string): MailOptions => ({
  to: '',
  subject: 'Password Reset Request',
  html: `<h2>Reset Your Password</h2><p>Click the link below to reset your password:</p><a href="${resetLink}">${resetLink}</a><p>Link expires in 1 hour.</p>`,
});

export const orderConfirmationTemplate = (orderId: string, total: string): MailOptions => ({
  to: '',
  subject: `Order Confirmed - #${orderId}`,
  html: `<h2>Order Confirmed!</h2><p>Your order <strong>#${orderId}</strong> has been placed successfully.</p><p>Total: <strong>${total}</strong></p>`,
});
