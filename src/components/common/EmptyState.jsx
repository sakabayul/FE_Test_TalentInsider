import {
  Button,
} from "@/components/common";

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <img
        src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png"
        alt="empty"
        className="h-40"
      />

      <h2 className="mt-5 text-2xl font-bold">
        Property Not Found
      </h2>

      <p className="mt-2 text-gray-500">
        Sorry, there’s no result related to “(<span className="font-bold">keyword</span>)”. We’ll keep updating and take notes of your interest.
      </p>

      {/* BUTTON */}
      <Button
        variant = 'property'
        type="submit"
        className="h-13 text-xl mt-5 font-semibold"
        size="md"
      >
        See other property
      </Button>
    </div>
  );
}

export default EmptyState;