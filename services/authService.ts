
import { User } from '../types';

/**
 * In a production environment, these calls would point to your Node.js/Python/Go backend.
 * Example: 'https://api.sastatour.in/v1/auth/send-otp'
 */
const API_BASE_URL = 'https://api.example.com/auth'; 

export async function sendOtpToPhone(phone: string): Promise<{ success: boolean; message: string }> {
  try {
    // In demo mode, we simulate the fetch call
    console.log(`Calling Backend: Generating OTP for +91${phone}...`);
    
    // REAL IMPLEMENTATION:
    /*
    const response = await fetch(`${API_BASE_URL}/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone })
    });
    return await response.json();
    */

    return new Promise((resolve) => {
      setTimeout(() => resolve({ success: true, message: "OTP Sent Successfully" }), 1500);
    });
  } catch (error) {
    return { success: false, message: "Network error. Try again." };
  }
}

export async function verifyOtpWithBackend(phone: string, otp: string): Promise<{ success: boolean; user?: User; message?: string }> {
  try {
    console.log(`Calling Backend: Verifying OTP ${otp} for ${phone}...`);

    // REAL IMPLEMENTATION:
    /*
    const response = await fetch(`${API_BASE_URL}/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone, otp })
    });
    return await response.json();
    */

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          user: {
            id: 'u_' + Math.random().toString(36).substr(2, 9),
            name: 'Guest Traveler',
            phone: phone,
            role: 'customer',
            ridesCompleted: 0,
            transactions: [],
            rewards: 100
          }
        });
      }, 1500);
    });
  } catch (error) {
    return { success: false, message: "Invalid OTP. Please check and try again." };
  }
}
