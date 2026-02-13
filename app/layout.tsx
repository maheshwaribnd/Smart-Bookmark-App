import AuthProvider from "./Components/AuthProvider";
import "./globals.css";


export default function RootLayout({ children }: any) {
  return (
    <html>
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
