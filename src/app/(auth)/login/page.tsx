"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { PodiumCta } from "@/components/podium/PodiumCta";

export default function LoginPage() {
  const router = useRouter();

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    router.push("/cockpit");
  }

  return (
    <div>
      <div className="mb-10 flex justify-center">
        <BrandLogo variant="horizontal" href="/login" size={140} />
      </div>
      <h1 className="podium-greeting text-center text-ink">A casa tá aberta.</h1>
      <p className="mt-3 text-center text-[13px] text-mute">Entre no seu cockpit.</p>

      <form onSubmit={handleLogin} className="mt-10 space-y-4">
        <div>
          <label htmlFor="email" className="mb-2 block text-[10px] uppercase tracking-[0.14em] text-mute">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            defaultValue="piloto@email.com"
            className="podium-field"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-2 block text-[10px] uppercase tracking-[0.14em] text-mute">
            Senha
          </label>
          <input
            id="password"
            type="password"
            defaultValue="123456"
            className="podium-field"
          />
        </div>
        <div className="pt-2">
          <PodiumCta type="submit" className="w-full justify-center">
            Entrar
          </PodiumCta>
        </div>
      </form>

      <p className="mt-8 text-center text-[13px] text-mute">
        Novo na pista?{" "}
        <Link href="/cadastro" className="text-gold">
          Cadastre-se
        </Link>
      </p>
    </div>
  );
}
