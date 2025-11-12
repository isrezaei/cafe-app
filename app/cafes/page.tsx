import React, { Suspense } from "react";
import Cafes from "@/components/Cafes";

const Page = () => {
  return (
    <Suspense>
      <Cafes />
    </Suspense>
  );
};

export default Page;
