export const getUserFromEmail = (email: string): string => {
  return email.split('@')[0];
};
