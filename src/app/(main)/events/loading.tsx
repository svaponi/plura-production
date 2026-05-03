import Loading from "@/components/global/loading";
import React from "react";
import { currentUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";

const LoadingEventsPage = async () => {
  const user = await currentUser();
  if (!user) return redirect("/sign-in");
  return (
    <div className="h-screen w-screen flex justify-center items-center">
      <Loading></Loading>
    </div>
  );
};

export default LoadingEventsPage;
