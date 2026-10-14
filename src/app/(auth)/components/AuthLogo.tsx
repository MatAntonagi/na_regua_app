import Image from "next/image";

export function AuthLogo() {
  return (
    <div className="flex flex-col justify-center items-center w-12 h-12 rounded-xl bg-ink mb-6">
      <Image
        src="/images/logo_naregua.png"
        alt="Logo"
        width={40}
        height={40}
        className="dark:hidden"
      />
      <Image
        src="/images/logo_naregua_dark.png"
        alt="Logo"
        width={40}
        height={40}
        className="hidden dark:block"
      />
    </div>
  );
}
