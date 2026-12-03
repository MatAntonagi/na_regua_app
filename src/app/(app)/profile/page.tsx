"use client";
import { SettingsRow } from "@/src/components/ui/SettingsRow";
import {
  IconBell,
  IconClock,
  IconMoon,
  IconScissors,
  IconUser,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { PageHeader } from "@/src/components/ui/PageHeader";
import { getInitials } from "@/src/lib/format";
import { SettingsGroup } from "@/src/components/ui/SettingsGroup";
import Switch from "@/src/components/ui/Switch";
import { Button } from "@/src/components/ui/Button";

export default function ProfilePage() {
  const { resolvedTheme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const toggleNotifications = () => {
    setNotifications((prev) => !prev);
  };

  const isDark = mounted && resolvedTheme === "dark";

  const name = "John Doe"; // Replace with the actual user's name
  const barberShop = "Barber Shop Name"; // Replace with the actual barber shop name

  return (
    <>
      <PageHeader title="Profile" />

      <div className="flex items-center gap-3.5 mb-6">
        <div className="flex w-14 h-14 rounded-full bg-ink text-paper font-bold text-h3 items-center justify-center shrink-0 ">
          {getInitials(name)}
        </div>
        <div className="flex flex-col gap-0.5">
          <p className="text-body font-bold">{name}</p>
          <p className="text-h6 text-muted">{barberShop}</p>
        </div>
      </div>

      <SettingsGroup label="Conta">
        <SettingsRow
          label="Dados Pessoais"
          icon={IconUser}
          href="/profile/personal-info"
        />
        <SettingsRow
          icon={IconClock}
          label="Horário de funcionamento"
          href="..."
        />
        <SettingsRow icon={IconScissors} label="Serviços e preços" href="..." />
      </SettingsGroup>

      <SettingsGroup label="Preferências">
        <SettingsRow
          icon={IconMoon}
          label="Modo Escuro"
          trailing={
            <Switch
              active={isDark}
              onToggle={toggleTheme}
              label="Modo Escuro"
            />
          }
        />
        <SettingsRow
          icon={IconBell}
          label="Notificações"
          trailing={
            <Switch
              active={notifications}
              onToggle={toggleNotifications}
              label="Notificações"
            />
          }
        />
      </SettingsGroup>
      <Button
        variant="danger"
        className="w-full mt-6"
        onClick={() => {
          console.log("Saindo da conta...");
        }}
      >
        Sair da Conta
      </Button>
    </>
  );
}
