export function isPremium(user: { plan: string }) {
  return user.plan === "premium";
}
