import type { Metadata } from "next";
import { Suspense } from "react";
import { FormSkeleton } from "@/components/Skeletons";
import { logIn } from "@/app/actions/auth";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

async function Form({ searchParams }: { searchParams: PageProps<"/account/login">["searchParams"] }) {
  const next = (await searchParams).next;
  return <AuthForm mode="login" action={logIn} next={typeof next === "string" ? next : undefined} />;
}

export default function Page({ searchParams }: PageProps<"/account/login">) {
  return (
    <div className="container-page max-w-md py-12">
      <h1 className="mb-2 text-3xl font-extrabold text-plum-900">Log in to see your eSIMs</h1>
      <p className="mb-6 text-muted">Your QR codes and order history, all in one place. Use the email you paid with and we&apos;ll show past orders too.</p>
      <Suspense fallback={<FormSkeleton />}>
        <Form searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
