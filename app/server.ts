import "server-only";

export type ServerType = {
  name: string;
};

export default function server() {
  return {
    name: "John Doe",
  };
}
