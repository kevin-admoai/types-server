"use client";

import { type ServerType } from "./server";

export default function Client({
  serverUtils: { name },
}: {
  serverUtils: ServerType;
}) {
  return <div>Name: {name}</div>;
}
