import Link from "next/link";
import Shell from "@/components/Shell";
export const metadata = { title: "Reviewers only" };
export default async function NotAllowed({ searchParams }: { searchParams: Promise<{ need?: string }> }) {
  const need = (await searchParams).need === "maintainer" ? "maintainers" : "reviewers";
  return (
    <Shell>
      <div className="narrow" style={{ paddingTop: 72 }}>
        <p className="eyebrow">This page is for {need}</p>
        <h1>{need === "maintainers" ? "Maintainers only" : "Reviewers only"}</h1>
        <p className="muted">{need === "maintainers" ? "Merging changes is for maintainers, the people who look after each language." : "Reviewing changes needs a short check for the languages you read. Readers can still read, add notes and suggest fixes."}</p>
        <div className="row">
          {need === "reviewers" ? <Link href="/reviewer" className="btn btn-primary">Become a reviewer</Link> : null}
          <Link href="/read" className="btn">Back to reading</Link>
        </div>
      </div>
    </Shell>
  );
}
