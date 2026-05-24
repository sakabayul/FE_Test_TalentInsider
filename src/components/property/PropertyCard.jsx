import {
  MapPin,
  Clock3,
  Bookmark,
} from "lucide-react";
import emptyImage from "@/assets/TidakAdaGambar.png"
import { capitalizeFirstLetter, formatPrice } from "@/utils/helper";

function PropertyCard({ property }) {
  console.log("Property:", property)
  return (
    <div className="rounded-2xl bg-white p-4 shadow-lg">
      <div className="flex justify-between">
        <div className="flex gap-4">
          <img
            src={property.image_url || emptyImage}
            alt={property.name}
            className="h-20 w-20 rounded-lg object-cover"
            onError={(e) => {
              e.target.src = emptyImage;
            }}
          />

          <div>
            <h3 className="line-clamp-1 text-xl font-semibold">
              {property.name}
            </h3>

            <p className="line-clamp-1 text-gray-500">
              {property.city || "Tidak Ada!"}
            </p>
          </div>
        </div>

        <Bookmark className="text-blue-800" size={36} />
      </div>

      <div className="mt-5 flex gap-3 justify-between text-center font-semibold">
        <span className="flex-1 rounded-lg bg-blue-100 px-4 py-2 text-blue-800 ">
          {capitalizeFirstLetter(property.type)}
        </span>

        <span className="flex-1 rounded-lg bg-blue-100 px-4 py-2 text-blue-800">
          {capitalizeFirstLetter(property.status)}
        </span>

        <span className="flex-1 rounded-lg bg-blue-100 px-4 py-2 text-blue-800">
          IDR {formatPrice(property.price)}
        </span>
      </div>

      <hr className="my-3 border-gray-300" />

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <MapPin size={16} />

          <span className="line-clamp-1 w-28">
            {property.address}
          </span>
        </div>
        <div className="flex gap-3">
          <div className="flex gap-3 bg-amber-100 px-2">
            <span>
              LT {property.land_area} m²
            </span>

            <span>
              LB {property.building_area} m²
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Clock3 size={16} />

            <span>
              {property.postedAt}
            </span>
          </div>
        </div>
      </div>

      <button className="mt-5 w-full rounded-xl bg-gradient-to-r from-pink-500 to-pink-700 py-3 text-lg font-semibold text-white">
        Book
      </button>
    </div>
  );
}

export default PropertyCard;