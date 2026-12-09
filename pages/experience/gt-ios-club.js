import Seo from '@/components/Seo';
import Link from 'next/link';
import CaseStudyLayout from '@/components/CaseStudyLayout';
import { CaseHero, CaseStats, NextLink } from '@/components/CaseStudy';

const DESCRIPTION =
  "I went from developer to Tech Lead across three iOS Club apps, and co-led the 20+ person team that built Contour.";

export default function GTIOSClub() {
  return (
    <>
      <Seo title="Tech Lead, GT iOS Club | Neel Maddu" description={DESCRIPTION} />

      <CaseStudyLayout backHref="/#exp-gt-ios-club">
        <CaseHero
          title="Tech Lead, GT iOS Club"
          sub={DESCRIPTION}
          facts={[
            { label: 'Team', value: 'Georgia Tech iOS Club' },
            { label: 'Role', value: 'Tech Lead, Aug – Dec 2026' },
            { label: 'When', value: 'Aug 2025 – Dec 2026' },
          ]}
        />

        <CaseStats
          items={[
            { value: '3', caption: 'apps across 3 semesters' },
            { value: '20+', caption: 'developers on Contour' },
            { value: '26', caption: 'pull requests with my code' },
            { value: '41', caption: "teammates' pull requests I merged" },
          ]}
        />

        <h2>Three apps, three semesters</h2>
        <ul>
          <li>iOS Developer (Fall 2025), JotDown: built Siri read-back App Intents, cross-tab category navigation and the &apos;Other&apos; category in a 20-developer on-device AI notes app.</li>
          <li>Senior iOS Developer (Spring 2026), SmartCompose: finished the Slack integration (OAuth sign-in and live send and receive inside the app), and set up the team&apos;s pattern for keeping API keys out of the repo.</li>
          <li>Tech Lead (Fall 2026), Contour: co-led the whole project team with one other Tech Lead, and co-led the Surface Understanding sub-team.</li>
        </ul>

        <h2>Leading Contour</h2>
        <p>
          <Link href="/projects/contour">Contour</Link> is an accessibility app built to guide blind and low-vision users to buttons on appliance panels they have never seen, starting with microwaves. The team was 20+ developers, which only works if people can build in parallel without blocking each other.
        </p>
        <ul>
          <li>Restructured the shared Swift codebase for 3 sub-teams and 12 parallel lanes, and fixed its isolation rule so every lane could test against shared mocks instead of waiting on another.</li>
          <li>Placed 16 junior developers onto sub-teams so everyone got their first or second choice.</li>
          <li>Helped maintain the team&apos;s CI, wrote its debug tooling scripts, and moved every package, the app, and CI to Xcode 27 and iOS 27.</li>
          <li>Opened 36 of the repo&apos;s 107 issues, most of them lane tasks for the Surface Understanding sub-team, and reviewed and merged pull requests from all three sub-teams.</li>
          <li>Assembled the Demo Day build and wrote 111 of the 229 non-merge commits on main from October 5 on.</li>
        </ul>

        <NextLink href="/experience/gtri-cipher-lab" title="Software Engineer Intern" prefix="Next role" />
      </CaseStudyLayout>
    </>
  );
}
