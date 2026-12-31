import Link from "next/link";
import AddTaskButton
  from "./AddTaskButton";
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
        <nav>
          <Link href="/">
            Việc cần làm
          </Link>
          {" · "}
          <Link href="/gioi-thieu">
            Giới thiệu
          </Link>
        </nav>
        <AddTaskButton />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
