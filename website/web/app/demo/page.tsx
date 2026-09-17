import { Suspense } from "react";

import { DemoView } from "@/components/demo/demo-view";

export default function DemoPage() {
  return (
    <Suspense fallback={null}>
      <DemoView />
    </Suspense>
  );
}
