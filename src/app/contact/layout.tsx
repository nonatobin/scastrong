import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Nona Tobin",
  description:
    "Get in touch with Nona Tobin — SCA Board candidate 2026. Email nona@SCAstrong.com.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
