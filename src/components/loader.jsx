import { Loader2 } from "lucide-react";

const Loader = () => {
  return (
    <div className="flex justify-center items-center my-20">
      <Loader2 className="text-red-500 size-12 animate-spin" />
    </div>
  );
};

export default Loader;
