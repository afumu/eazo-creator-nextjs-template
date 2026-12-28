"use client";

import Link from "next/link";
import { FileQuestion, Home } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@astryxdesign/core/Button";
import { ErrorPageShell } from "@/components/errors/error-page-shell";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <ErrorPageShell>
      <div className="flex flex-col items-center text-center">
        <div className="mb-6 flex size-16 items-center justify-center rounded-2xl border border-border/80 bg-card shadow-sm">
          <FileQuestion className="size-8 text-muted-foreground" strokeWidth={1.5} />
        </div>

        <p className="text-[5rem] font-semibold leading-none tracking-tighter text-foreground/10 select-none">
          {t("errors.notFound.code")}
        </p>

        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          {t("errors.notFound.title")}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {t("errors.notFound.description")}
        </p>

        <div className="mt-8">
          <Button
            href="/"
            as={Link}
            size="lg"
            variant="primary"
            label={t("errors.notFound.backHome")}
            icon={<Home className="size-4" />}
          />
        </div>
      </div>
    </ErrorPageShell>
  );
}
