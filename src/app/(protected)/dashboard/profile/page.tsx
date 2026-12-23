import ProfileSummary from "./components/profile-summary";
import AccountSecurity from "./components/account-security";

export const metadata = { title: "My profile" };

export default function ProfilePage() {
  return (
    <>
      <div className="dash-heading">
        <h1>My profile</h1>
        <p>Manage your information and account access.</p>
      </div>
      <ProfileSummary />
      <AccountSecurity />
    </>
  );
}
