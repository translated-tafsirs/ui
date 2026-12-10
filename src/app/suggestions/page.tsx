import Shell from "@/components/Shell";
import SuggestionsList from "@/components/SuggestionsList";
import { requireUser } from "@/lib/session";
export const metadata = { title: "My suggestions" };
export default async function Suggestions() {
  const user = await requireUser("suggest-fix", "/suggestions");
  return (<Shell current="suggestions"><div className="narrow" style={{ paddingTop: 40 }}><p className="eyebrow">Kept on this device</p><h1>My suggestions</h1><SuggestionsList sub={user.sub} /></div></Shell>);
}
