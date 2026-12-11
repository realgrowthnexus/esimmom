import "server-only";
import QRCode from "qrcode";

export const qrSvg = (text: string) => QRCode.toString(text, { type: "svg", margin: 1, width: 280, errorCorrectionLevel: "M" });
export const qrPng = (text: string) => QRCode.toBuffer(text, { type: "png", margin: 2, width: 400, errorCorrectionLevel: "M" });
