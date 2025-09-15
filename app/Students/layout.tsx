import Navbar2 from './Navbar2'
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen">
        <Navbar2/>
      {children}
    </div>
  );
}