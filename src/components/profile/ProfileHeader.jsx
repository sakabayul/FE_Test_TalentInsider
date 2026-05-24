import {
  Pencil
} from "lucide-react";
import ProfileNavbar from "@/components/profile/ProfileNavbar";
import Button from "@/components/common/Button";

function ProfileHeader({ user }) {
  return (
    <section className="relative">
      {/* NAVBAR */}
      <ProfileNavbar />

      {/* COVER */}
      <div className="relative h-[350px] overflow-hidden rounded-b-[40px]">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
          alt="cover"
          className="h-full w-full object-cover"
        />

        <button className="absolute right-5 top-5 rounded-lg bg-white p-3 shadow cursor-pointer">
          <Pencil />
        </button>
      </div>

      {/* PROFILE CARD */}
      <div className="relative mx-auto mt-8 max-w-[95%] rounded-t-[50px] bg-white px-10 pb-10 pt-24 shadow-lg">
        {/* AVATAR */}
        <div className="absolute left-1/2 -top-10 -translate-x-1/2 -translate-y-1/2">
          <div className="rounded-b-full rounded-t-[40px] border-[15px] border-red-600">
            <img
              src={
                user?.avatar ||
                "https://i.pravatar.cc/200"
              }
              alt="profile"
              className="h-50 w-40 rounded-b-full rounded-t-[40px] object-cover"
            />
          </div>
        </div>

        <div className="relative">
          {/* ACTION */}
          <div className="absolute right-0 top-1/2 flex -translate-y-1/2 flex-col gap-4">
            <Button variant="outline" size="md">
              Button
            </Button>

            <Button variant="outline" size="md">
              Button
            </Button>

            <Button variant="primary" className="px-12 py-3" size="md">
              Button
            </Button>
          </div>

          {/* USER INFO */}
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-3">
              <h2 className="text-5xl font-bold">
                {user?.first_name} {user?.last_name}
              </h2>

              <Pencil
                size={22}
                className="text-gray-400 cursor-pointer"
              />
            </div>

            <p className="mt-3 text-lg text-gray-500">
              South Jakarta, DKI Jakarta,
              Indonesia
            </p>

            <Button variant="primary" className="mt-6 px-12 py-3">
              Button
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfileHeader;