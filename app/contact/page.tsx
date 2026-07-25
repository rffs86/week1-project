"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import { getToken } from "@/lib/auth";

export default function Contact() {
  const router = useRouter();

  useEffect(() => {
    if (!getToken()) {
      router.push("/login");
    }
  }, [router]);

  return (
    <div className="flex flex-col gap-6 max-w-lg">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Contact</h1>
        <p className="text-gray-600">
          Have a question or want to work together? Fill out the form below and
          I&apos;ll get back to you as soon as possible.
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
