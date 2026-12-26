import { useParams } from "react-router-dom";
import PageHeader from "@/components/common/PageHeader";
import SampleBadge from "@/components/common/SampleBadge";
import { policies } from "@/config/content";
import { usePageTitle } from "@/hooks/usePageTitle";
import NotFoundPage from "./NotFoundPage";

export default function PolicyPage() {
  const { slug = "" } = useParams();
  const policy = Object.prototype.hasOwnProperty.call(policies, slug) ? policies[slug] : undefined;
  usePageTitle(policy?.title);
  if (!policy) return <NotFoundPage />;

  return (
    <>
      <PageHeader title={policy.title} crumbs={[{ label: "Home", to: "/" }, { label: policy.title }]} />
      <div className="container-x py-12">
        <article className="mx-auto max-w-3xl rounded-3xl border border-line bg-white p-7 shadow-card sm:p-10">
          <SampleBadge>Draft, to be completed by PearlNuts</SampleBadge>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink/85">
            {policy.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </article>
      </div>
    </>
  );
}
