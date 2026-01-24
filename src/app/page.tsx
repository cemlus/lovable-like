"use client";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "../trpc/client";
import { caller } from "../trpc/server";

const Page = () => {
  const trpc = useTRPC();
  trpc.createAI.queryKey({ text: "world" });
  const { data } = useQuery(trpc.createAI.queryOptions({ text: "World!" }));

  // fetching data from a server component
  caller

  return (
    <>
      <div>hello</div>
      <div>{JSON.stringify(data)}</div>
    </>
  );
};

export default Page;
