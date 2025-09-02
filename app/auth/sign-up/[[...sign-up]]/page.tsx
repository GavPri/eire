import { SignUp } from "@clerk/nextjs";
import React from "react";

export default function Page() {
  return (
    <div className="w-full h-full flex justify-center items-center">
      <SignUp />
    </div>
  );
}
