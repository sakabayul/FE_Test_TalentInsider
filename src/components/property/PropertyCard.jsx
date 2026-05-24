import {
  MapPin,
  Clock3,
  Bookmark,
  ShieldCheck,
} from "lucide-react";
import emptyImage from "@/assets/TidakAdaGambar.png"
import { capitalizeFirstLetter, formatPrice, formatTimeAgo } from "@/utils/helper";

function PropertyCard({ property }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-lg">
      <div className="flex justify-between">
        <div className="flex gap-4">
          <img
            src={property.image_url || emptyImage}
            alt={property.name}
            className="h-12 w-12 rounded-lg object-cover"
            onError={(e) => {
              e.target.src = emptyImage;
            }}
          />

          <div>
            <h3 className="line-clamp-1 text-xl font-semibold">
              {property.name}
            </h3>

            <div className="flex items-center gap-2">
              <span>
                {property.city || "Kota Tidak Ada!"}
              </span>

              <ShieldCheck className="text-blue-500" size={18} />
            </div>
          </div>
        </div>

        <Bookmark className="text-blue-800 ml-3 shrink-0 cursor-pointer" size={27} />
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

      <hr className="mt-2 border-gray-300" />

      <div className="flex my-3 items-center justify-between text-sm">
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
              {formatTimeAgo(property.updated_at)}
            </span>
          </div>
        </div>
      </div>

      <button className="w-full rounded-md 
      bg-[radial-gradient(200px_circle_at_90%_300%,_rgba(0,0,0,0.4),_transparent_70%),radial-gradient(200px_circle_at_20%_-80%,_rgba(255,255,255,0.4),_transparent_70%),linear-gradient(#ec0e52,_#ec0e52)]
      hover:brightness-90 py-2 text-lg font-semibold text-white cursor-pointer transition-all duration-300">
        Book
      </button>
    </div>
  );
}

export default PropertyCard;