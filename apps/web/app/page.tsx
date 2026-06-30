import { prismaclient } from "@repo/db";

export default async function page(){
  const users=await prismaclient.user.findMany();
  return(<div>
    {JSON.stringify(users)}
  </div>);
}