import React, { Suspense } from "react";
import Cafes from "@/components/Cafes";
import { redirect } from "next/navigation";

const Page = () => {
  return (
    <Suspense>
      <Cafes />
    </Suspense>
  );
};

export default Page;
