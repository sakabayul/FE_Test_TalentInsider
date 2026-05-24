import {
  Clock3,
  Bookmark,
  MapPin,
} from "lucide-react";

function ProfilePropertyItem() {
  return (
    <div className="flex flex-col justify-between gap-5 border-b py-8 lg:flex-row">
      <div className="flex gap-5">
        <img
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
          alt="property"
          className="h-32 w-32 rounded-2xl object-cover"
        />

        <div>
          <h3 className="text-3xl font-bold">
            Darmawangsa Residence
          </h3>

          <p className="mt-2 text-gray-500">
            Bekasi
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <span className="rounded-lg bg-blue-100 px-4 py-2 text-blue-700">
              Rumah
            </span>

            <span className="rounded-lg bg-blue-100 px-4 py-2 text-blue-700">
              New
            </span>

            <span className="rounded-lg bg-blue-100 px-4 py-2 text-blue-700">
              IDR 5M
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-5 text-gray-500">
            <div className="flex items-center gap-2">
              <MapPin size={16} />

              Jakarta, Indonesia
            </div>

            <span>
              LT 105 m²
            </span>

            <span>
              LB 98 m²
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-8">
        <div className="flex items-center gap-2 text-gray-500">
          <Clock3 size={18} />

          3d
        </div>

        <Bookmark className="text-blue-700" />
      </div>
    </div>
  );
}

export default ProfilePropertyItem;