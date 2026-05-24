import MainLayout from "@/layouts/MainLayout";

import {
  useAuthStore,
} from "@/store/authStore";

import ProfileHeader from "@/components/profile/ProfileHeader";
import ProfileStatusCard from "@/components/profile/ProfileStatusCard";
import AboutCard from "@/components/profile/AboutCard";
import MyPropertyList from "@/components/profile/MyPropertyList";
import ProfileFooter from "@/components/profile/ProfileFooter";

function ProfilePage() {
  const user = useAuthStore(
    (state) => state.user
  );

  return (
    <MainLayout>
      <ProfileHeader user={user} />

      <section className="mx-auto bg-gray-100 py-8 max-w-[95%]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[350px_1fr]">
          {/* LEFT */}
          <div className="space-y-8">
            <ProfileStatusCard />

            <AboutCard />
          </div>

          {/* RIGHT */}
          <MyPropertyList />
        </div>
      </section>

      <ProfileFooter />
    </MainLayout>
  );
}

export default ProfilePage;