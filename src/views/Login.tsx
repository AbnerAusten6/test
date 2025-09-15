import { useEffect } from "react";

import request from "@/utils/request";

export default function Login() {
  useEffect(() => {
    request.get("/users?id=123456", {}).then((res) => {
      console.log(res);
    });
  }, []);
  return <div>Login</div>;
}
