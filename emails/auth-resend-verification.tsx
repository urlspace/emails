import UrlsButton from "./_components/urls-button";
import UrlsText from "./_components/urls-text";
import UrlsLayout from "./_components/urls-layout";

interface AuthResendVerificationProps {
  Url?: string;
}

export default function AuthResendVerification({ Url = "{{.Url}}" }: AuthResendVerificationProps) {
  return (
    <UrlsLayout>
      <UrlsText>
        You requested a new activation link for your{" "}
        <strong style={{ fontWeight: 700 }}>url.space</strong> account. The activation link expires
        in 24 hours.
      </UrlsText>
      <UrlsButton href={Url}>Activate account</UrlsButton>
    </UrlsLayout>
  );
}

AuthResendVerification.PreviewProps = {
  Url: "https://url.space/auth/signup/123",
} satisfies AuthResendVerificationProps;
