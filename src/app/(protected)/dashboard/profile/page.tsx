import ProfileEditor from "./components/profile-editor";
import AccountSecurity from "./components/account-security";
export const metadata = { title: "My profile" };

export default function ProfilePage() {
  return (
    <>
      <div className="dash-heading">
        <h1>My profile</h1>
        <p>Manage your personal details and account preferences.</p>
      </div>
      <div className="profile-grid">
        <ProfileEditor />
        <AccountSecurity />
      </div>
    </>
  );
}
