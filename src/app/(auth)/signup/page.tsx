import GoogleSignIn from "../components/google-sign-in";
import AuthLink from "../components/auth-link";
import SignupForm from "./components/signup-form";

export const metadata = { title: "Sign up | PlaySlot" };

export default function Page() {
  return (
    <GoogleSignIn
      title="Create account"
      description="Choose how you want to use PlaySlot."
    >
      <SignupForm />
      <p>
        Already have an account? <AuthLink href="/login">Log in</AuthLink>
      </p>
    </GoogleSignIn>
  );
}
