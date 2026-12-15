import "./globals.css";
import { TimeMachineScroll } from "../components/TimeMachineScroll";

export const metadata = {
  title: "CreativeBee — The All-in-One Creator Platform",
  description:
    "Sell courses, digital products, 1:1 sessions and services. CreativeBee is the all-in-one platform for influencers, developers, educators, designers and marketers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <TimeMachineScroll />
        {children}
      </body>
    </html>
  );
}
