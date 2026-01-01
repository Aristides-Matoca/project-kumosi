// globals.js
export let otp_ = '';
export let email_ = '';
export let user = null;
export let token = null;

export const setAuthValues = (newOTP, newEmail, newUser, newToken) => {
  otp_ = newOTP;
  email_ = newEmail;
  user = newUser;
  token = newToken;
};

export const isAuthenticated = () => {
  return !!user || !!token;
};
