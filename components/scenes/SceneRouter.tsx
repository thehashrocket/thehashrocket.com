"use client";

import { useSceneStore } from "@/lib/store";
import { caseStudies } from "@/lib/case-studies";
import { HeroScene } from "./HeroScene";
import { PharmaScene } from "./PharmaScene";
import { NonprofitScene } from "./NonprofitScene";
import { GrantScene } from "./GrantScene";
import { PrintPortalScene } from "./PrintPortalScene";
import { ConsolidationScene } from "./ConsolidationScene";
import { ModernizeScene } from "./ModernizeScene";
import { AuditScene } from "./AuditScene";
import { AutomationScene } from "./AutomationScene";
import { VolunteerScene } from "./VolunteerScene";

export function SceneRouter() {
  const currentScene = useSceneStore((s) => s.currentScene);
  const scrollProgress = useSceneStore((s) => s.scrollProgress);

  return (
    <>
      <HeroScene
        progress={scrollProgress}
        active={currentScene === "hero"}
      />
      <PharmaScene
        progress={scrollProgress}
        active={currentScene === "pharma-wms"}
        accent={caseStudies["pharma-wms"].accent}
      />
      <NonprofitScene
        progress={scrollProgress}
        active={currentScene === "nonprofit-matching"}
        accent={caseStudies["nonprofit-matching"].accent}
      />
      <GrantScene
        progress={scrollProgress}
        active={currentScene === "grant-discovery"}
        accent={caseStudies["grant-discovery"].accent}
      />
      <PrintPortalScene
        progress={scrollProgress}
        active={currentScene === "print-portal"}
        accent={caseStudies["print-portal"].accent}
      />
      <ConsolidationScene
        progress={scrollProgress}
        active={currentScene === "storefront-consolidation"}
        accent={caseStudies["storefront-consolidation"].accent}
      />
      <ModernizeScene
        progress={scrollProgress}
        active={currentScene === "wordpress-modernization"}
        accent={caseStudies["wordpress-modernization"].accent}
      />
      <AuditScene
        progress={scrollProgress}
        active={currentScene === "fleet-security-audit"}
        accent={caseStudies["fleet-security-audit"].accent}
      />
      <AutomationScene
        progress={scrollProgress}
        active={currentScene === "automation-rescue"}
        accent={caseStudies["automation-rescue"].accent}
      />
      <VolunteerScene
        progress={scrollProgress}
        active={currentScene === "volunteerready"}
        accent={caseStudies.volunteerready.accent}
      />
    </>
  );
}
