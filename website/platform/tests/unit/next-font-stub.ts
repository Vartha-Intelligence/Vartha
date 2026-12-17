// next/font/local only works inside the Next compiler. Unit tests get class names instead.
export default function localFont({ variable }: { variable?: string }) {
  return { className: "font", variable: variable ?? "", style: { fontFamily: "font" } };
}
