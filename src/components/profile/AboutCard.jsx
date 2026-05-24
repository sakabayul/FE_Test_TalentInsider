import { Pencil } from "lucide-react";

function AboutCard() {
  return (
    <div className="rounded-md bg-white p-6 shadow">
      <div className="flex items-center justify-between">
        <h3 className="text-3xl font-bold">
          About
        </h3>

        <Pencil className="text-gray-400 cursor-pointer" />
      </div>

      <p className="mt-6 text-lg leading-9 text-gray-600">
        Lorem ipsum dolor sit amet,
        consectetur adipiscing elit.
        Etiam eu turpis molestie,
        dictum est a, mattis tellus.
        Sed dignissim, metus nec
        fringilla accumsan, risus sem
        sollicitudin lacus, ut
        interdum tellus elit sed
        risus.
      </p>

      <button className="mt-3 font-semibold cursor-pointer">
        ...see more
      </button>
    </div>
  );
}

export default AboutCard;