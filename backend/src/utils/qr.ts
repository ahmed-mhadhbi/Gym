import QRCode from "qrcode";

export const generateQrDataUrl = async (text: string) => {
  return QRCode.toDataURL(text, { width: 300, margin: 1 });
};
