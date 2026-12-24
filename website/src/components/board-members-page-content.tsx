import Image from "next/image";
import { UserRound } from "lucide-react";
import { getActiveBoardMembers } from "@/lib/board-members";

type BoardMember = Awaited<ReturnType<typeof getActiveBoardMembers>>[number];

function MemberPortrait({ member }: { member: BoardMember }) {
  const displayName = member.data.name || "Name to be added";

  if (member.data.portrait) {
    return (
      <div className="board-member-portrait">
        <Image
          src={member.data.portrait}
          alt={`Portrait of ${displayName}`}
          width={350}
          height={450}
          sizes="(max-width: 700px) 46vw, (max-width: 1100px) 30vw, 22vw"
        />
      </div>
    );
  }

  return (
    <div
      className="board-member-portrait board-member-portrait-placeholder"
      role="img"
      aria-label={`Silhouette placeholder portrait for ${displayName}`}
    >
      <UserRound size={62} strokeWidth={1.15} aria-hidden="true" />
      <span>Portrait to be added</span>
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
        <h1 className="font-serif text-balance">Our Board Members</h1>
        <p>
          Meet the dedicated individuals who provide leadership, guidance and direction to the All Nepal Himalayan Buddhist Association. Their collective commitment supports our mission of preserving Buddhist heritage, advancing education and serving communities across Nepal.
        </p>
      </header>

      <section className="board-group page-shell" aria-labelledby="executive-board-title">
        <div className="board-group-heading">
          <h2 id="executive-board-title" className="font-serif">Executive Board Members</h2>
        </div>
        <div className="board-member-grid">
          {executiveMembers.map((member) => <MemberCard key={member.slug} member={member} />)}
        </div>
      </section>

      <section className="board-group board-group-general page-shell" aria-labelledby="general-board-title">
        <div className="board-group-heading">
          <h2 id="general-board-title" className="font-serif">General Board Members</h2>
          <p>Members (Sadasya)</p>
        </div>
        <div className="board-member-grid">
          {generalMembers.map((member) => <MemberCard key={member.slug} member={member} />)}
        </div>
      </section>
    </main>
  );
}
