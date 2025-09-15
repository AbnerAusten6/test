import { Spin } from "antd";

export default function Loading({ tip = "Loading..." }: { tip?: string }) {
  return <Spin size="large" tip={"Loading"} className="request-loading" />;
}
