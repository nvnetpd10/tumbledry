import QRCode from "qrcode";

export default async function generateQrBase64(text: string): Promise<string> {
  try {
    const base64 = await QRCode.toDataURL(text);
    return base64; // This is: data:image/png;base64,...
  } catch (err) {
    console.error("QR Code generation error:", err);
    return "";
  }
};