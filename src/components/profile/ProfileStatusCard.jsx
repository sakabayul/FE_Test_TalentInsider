import Button from "@/components/common/Button";
import {
  Ellipsis 
} from "lucide-react";

function ProfileStatusCard() {
  return (
    <div className="rounded-md bg-white p-6 shadow">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-3xl font-bold">
            Profile Status
          </h3>

          <p className="mt-3 text-2xl font-semibold">
            Intermediate
          </p>

          <p className="mt-2 text-gray-500">
            Complete 2 steps to
            achieve Expert!
          </p>
        </div>

        <Button variant="titik3">
          <Ellipsis />
        </Button>
      </div>

      {/* PROGRESS */}
      <div className="mt-4">
        <div className="h-8 overflow-hidden rounded-md bg-gray-200 shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)]">
          <div className="flex h-full w-[70%] items-center justify-center bg-red-600 text-lg font-bold text-white">
            70%
          </div>
        </div>
      </div>

      {/* TASK */}
      <div className="mt-8 max-h-[350px] space-y-5 overflow-y-auto pr-2">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="rounded-2xl bg-gray-100 p-5"
          >
            <h4 className="text-xl font-bold">
              Which industry do you
              work in?
            </h4>

            <p className="mt-4 text-gray-600">
              Members who add an
              industry receive up to
              2.5 times as many
              profile views
            </p>
            <Button variant="outline" className="mt-5 px-5 py-2">
              Button
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProfileStatusCard;