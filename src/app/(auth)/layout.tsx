export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full min-h-screen flex justify-center md:p-4">
      <div className="w-full h-min max-w-115 p-4 bg-paper md:rounded-lg">
        {children}
      </div>
    </div>
  );
}
