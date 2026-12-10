import Nav from "./Nav";
export default function Shell({ current, children }: { current?: string; children: React.ReactNode }) {
  return (<><Nav current={current} /><main id="main">{children}</main></>);
}
