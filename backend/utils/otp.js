export const generateOTP = () => {
    const digits = '0123456789';
    let otp = '';
    for (let i = 0; i < 8; i++) {
      otp += digits[Math.floor(Math.random() * 10)];
    }
    return otp;
  };

export const expired = () => {
    let otp = new Date(Date.now() + 600000) // OTP expiration time: 10 minutes
    return otp;
  };
