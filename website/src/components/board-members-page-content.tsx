import Image from "next/image";
import { UserRound } from "lucide-react";
import { getActiveBoardMembers } from "@/lib/board-members";

type BoardMember = Awaited<ReturnType<typeof getActiveBoardMembers>>[number];

function MemberPortrait({ member }: { member: BoardMember }) {
  if (!member.data.portrait) {
    return (
      <div
        className="board-member-portrait board-member-portrait-placeholder"
        role="img"
        aria-label="Portrait not yet provided"
      >
        <UserRound size={44} strokeWidth={1.25} aria-hidden="true" />
        <span>Photo to be added</span>
      </div>
    );
  }

  return (
    <div className="board-member-portrait">
      <Image
        src={member.data.portrait}
        alt={`Portrait of ${member.data.name || "committee member"}`}
        width={350}
        height={525}
        sizes="(max-width: 700px) 46vw, (max-width: 1100px) 30vw, 22vw"
      />
    </div>
  );
}

function MemberCard({ member }: { member: BoardMember }) {
  const displayName = member.data.name || "Name to be added";

  return (
    <article
      className={`board-member-card${member.data.group === "executive" ? " board-member-card-executive" : ""}`}
    >
      <MemberPortrait member={member} />
      <div className="board-member-info">
        <h3>{displayName}</h3>
        <p>{member.data.designation}</p>
      </div>
    </article>
  );
}

export async function BoardMembersPageContent() {
  const members = await getActiveBoardMembers();
  const executiveMembers = members.filter((member) => member.data.group === "executive");
  const generalMembers = members.filter((member) => member.data.group === "general");

  return (
    <main id="main-content" className="board-page">
      <header className="board-intro page-shell">
        <p className="section-kicker">Leadership &amp; Governance</p>
        <h1 className="font-serif text-balance">Our Committee</h1>
        <p>
          The All Nepal Himalayan Buddhist Association is guided by a committee entrusted with supporting the organization&apos;s vision, institutional responsibilities and continued development.
        </p>
        <p>
          Our committee members contribute their time and commitment towards preserving Buddhist heritage, supporting social initiatives and advancing the objectives of the Association.
        </p>
      </header>

      <section className="board-group page-shell" aria-labelledby="executive-board-title">
        <div className="board-group-heading">
          <h2 id="executive-board-title" className="font-serif">Executive Committee</h2>
        </div>
        <div className="board-member-grid">
          {executiveMembers.map((member) => <MemberCard key={member.slug} member={member} />)}
        </div>
      </section>

      <section className="board-group board-group-general page-shell" aria-labelledby="general-board-title">
        <div className="board-group-heading">
          <h2 id="general-board-title" className="font-serif">General Committee Members</h2>
          <p>Members (Sadasya)</p>
        </div>
        <p className="board-group-note">
          Names and photographs for the General Committee will be added as they are confirmed by the Association.
        </p>
        <div className="board-member-grid">
          {generalMembers.map((member) => <MemberCard key={member.slug} member={member} />)}
        </div>
      </section>
    </main>
  );
}
