import BrokenApiSwitch
  from "./BrokenApiSwitch";
import Providers from "./providers";

export const metadata = {
  title: "Việc cần làm",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <BrokenApiSwitch />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
