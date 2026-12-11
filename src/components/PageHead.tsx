import type { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";

type Props = { title: string; crumbs: { label: string; href?: string }[]; children?: ReactNode };

export default function PageHead({ title, crumbs, children }: Props) {
  return (
    <div className="page-head">
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
}
