import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";

type Props = {
  searchParams: { state: string; code: string };
};

const EventsPage = async ({ searchParams }: Props) => {
  const invitationExists = await db.products.findUnique({
    where: {
      email: user.emailAddresses[0].emailAddress,
      status: "PENDING",
    },
  });
  return (
    <div className="p-4 text-center h-screen w-screen flex justify-center items-center flex-col">
      <h1 className="text-3xl md:text-6xl">Events!</h1>
      <p>Please contact support or your agency owner to get access</p>
      <Link href="/" className="mt-4 bg-primary p-2">
        Back to home
      </Link>
    </div>
  );
};

export default EventsPage;
