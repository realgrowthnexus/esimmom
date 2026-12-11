import type { Metadata } from "next";
import { Suspense } from "react";
import { FormSkeleton } from "@/components/Skeletons";
import { signUp } from "@/app/actions/auth";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = { title: "Create account", robots: { index: false } };

async function Form({ searchParams }: { searchParams: PageProps<"/account/signup">["searchParams"] }) {
  const next = (await searchParams).next;
  return <AuthForm mode="signup" action={signUp} next={typeof next === "string" ? next : undefined} />;
}

export default function Page({ searchParams }: PageProps<"/account/signup">) {
  return (
    <div className="container-page max-w-md py-12">
      <h1 className="mb-2 text-3xl font-extrabold text-plum-900">Create your eSIM Mom account</h1>
      <p className="mb-6 text-muted">Your QR codes and order history, all in one place. Use the email you paid with and we&apos;ll show past orders too.</p>
      <Suspense fallback={<FormSkeleton />}>
        <Form searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
