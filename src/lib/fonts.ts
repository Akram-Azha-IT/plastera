import localFont from "next/font/local";

export const industrialSans = localFont({
  src: [
    {
      path: "../../public/fonts/Barlow-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/Barlow-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Barlow-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Barlow-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-industrial",
  display: "swap",
});
