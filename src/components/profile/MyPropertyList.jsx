import {
  Ellipsis 
} from "lucide-react";
import ProfilePropertyItem from "./ProfilePropertyItem";
import Button from "@/components/common/Button";

function MyPropertyList() {
  return (
    <div className="rounded-md bg-white p-6 shadow">
      <div className="flex items-center justify-between">
        <h3 className="text-3xl font-bold">
          My Properties
        </h3>

        <Button variant="titik3">
          <Ellipsis />
        </Button>
      </div>

      <div className="mt-5">
        {[1, 2, 3, 4].map((item) => (
          <ProfilePropertyItem
            key={item}
          />
        ))}
      </div>

      <button className="mt-5 w-full rounded-xl bg-gray-100 py-5 text-center text-xl font-semibold text-gray-500 cursor-pointer">
        See More
      </button>
    </div>
  );
}

export default MyPropertyList;