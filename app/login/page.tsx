import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-6 max-w-sm mx-auto pt-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sign in</h1>
        <p className="text-gray-600 text-sm">
          Sign in to submit messages via the contact form.
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
