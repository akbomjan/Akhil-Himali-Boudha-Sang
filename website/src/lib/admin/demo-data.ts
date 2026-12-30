import { CONTENT_MODULES } from "./content-modules";
import type {
  AboutContent,
  AcademyContent,
  ActivityEntry,
  AdminState,
  AdminUser,
  CommitteeMember,
  ContactMessage,
  ContactSettings,
  ContentItem,
  GalleryImage,
  SiteSettings,
  UploadedImage,
} from "./types";

/**
 * Demonstration content for the UI-only phase.
 * Nothing here is read from or written to a database yet.
 */
export function createDemoState(): AdminState {
  let imageCounter = 0;
  const img = (src: string, name: string, size: string): UploadedImage => {
    imageCounter += 1;
    return { id: `img-${String(imageCounter).padStart(3, "0")}`, src, name, size };
  };

  const members: CommitteeMember[] = [
    {
      id: "mem-001",
      name: "Ang Dorje Sherpa",
      designation: "President",
      group: "executive",
      sortOrder: 1,
      active: true,
      photo: img("/images/committee-monk-portrait.png", "ang-dorje-sherpa.png", "412 KB"),
    },
    { id: "mem-002", name: "Kanchha Sherpa", designation: "Vice President", group: "executive", sortOrder: 2, active: true, photo: null },
    { id: "mem-003", name: "Chhiri Sherpa", designation: "General Secretary", group: "executive", sortOrder: 3, active: true, photo: null },
    { id: "mem-004", name: "Jhokpa Lama", designation: "Treasurer", group: "executive", sortOrder: 4, active: true, photo: null },
    { id: "mem-005", name: "Aita Kumar Tamang", designation: "Secretary", group: "executive", sortOrder: 5, active: true, photo: null },
    { id: "mem-006", name: "Pasang Sherpa", designation: "Member", group: "general", sortOrder: 6, active: true, photo: null },
    { id: "mem-007", name: "Dawa Gyaljen Sherpa", designation: "Member", group: "general", sortOrder: 7, active: true, photo: null },
    { id: "mem-008", name: "Mingma Dorje Tamang", designation: "Member", group: "general", sortOrder: 8, active: true, photo: null },
    { id: "mem-009", name: "Tenzing Norbu Lama", designation: "Member", group: "general", sortOrder: 9, active: true, photo: null },
    { id: "mem-010", name: "Pemba Tshering Sherpa", designation: "Member", group: "general", sortOrder: 10, active: true, photo: null },
    { id: "mem-011", name: "Nima Wangdi Lama", designation: "Member", group: "general", sortOrder: 11, active: true, photo: null },
    { id: "mem-012", name: "Phurba Gyaltsen Gurung", designation: "Member", group: "general", sortOrder: 12, active: true, photo: null },
    { id: "mem-013", name: "Lhakpa Sonam Sherpa", designation: "Member", group: "general", sortOrder: 13, active: true, photo: null },
    { id: "mem-014", name: "Tashi Dhondup Tamang", designation: "Member", group: "general", sortOrder: 14, active: true, photo: null },
    { id: "mem-015", name: "Karma Sonam Lama", designation: "Member", group: "general", sortOrder: 15, active: true, photo: null },
    { id: "mem-016", name: "Sangye Tashi Sherpa", designation: "Member", group: "general", sortOrder: 16, active: true, photo: null },
    { id: "mem-017", name: "Urgen Dorje Lama", designation: "Member", group: "general", sortOrder: 17, active: true, photo: null },
    { id: "mem-018", name: "Rinchen Wangmo Sherpa", designation: "Member", group: "general", sortOrder: 18, active: true, photo: null },
    { id: "mem-019", name: "Dolma Lhamo Tamang", designation: "Member", group: "general", sortOrder: 19, active: true, photo: null },
    { id: "mem-020", name: "Yangchen Dolkar Lama", designation: "Member", group: "general", sortOrder: 20, active: true, photo: null },
    { id: "mem-021", name: "Pema Choden Sherpa", designation: "Member", group: "general", sortOrder: 21, active: true, photo: null },
    { id: "mem-022", name: "Dhan Bahadur Tamang", designation: "Member", group: "general", sortOrder: 22, active: true, photo: null },
    { id: "mem-023", name: "Bikash Gurung", designation: "Member", group: "general", sortOrder: 23, active: true, photo: null },
  ];

  const work: ContentItem[] = [
    {
      id: "work-001",
      module: "work",
      title: "Buddha Academy Scholarship Programme",
      slug: "buddha-academy-scholarship-programme",
      excerpt: "Full scholarships that keep children from disadvantaged Himalayan families in school.",
      body:
        "The Scholarship Programme covers tuition, uniforms, books and daily meals for children whose families cannot meet the cost of schooling.\n\nScholars are selected together with local school committees, and progress is reviewed each term with teachers and guardians.",
      category: "Education",
      status: "published",
      featuredImage: img("/images/buddha-academy-school-courtyard.png", "buddha-academy-courtyard.png", "1.8 MB"),
      seoTitle: "Buddha Academy Scholarship Programme | ANHBA",
      seoDescription: "Scholarships for children from disadvantaged Himalayan families at Buddha Academy, Boudha.",
      updatedAt: "21 Dec 2026",
      updatedBy: "Suman Shrestha",
      meta: { location: "Boudha, Kathmandu", beneficiaries: "210 children" },
    },
    {
      id: "work-002",
      module: "work",
      title: "Mobile Health Camps in Remote Himalaya",
      slug: "mobile-health-camps-in-remote-himalaya",
      excerpt: "Temporary clinics bringing doctors, medicines and eye care to highland villages.",
      body:
        "Mobile Health Camps travel to remote settlements where the nearest hospital is days away. Each camp offers general consultations, dental care, eye screening and maternal health advice.\n\nPatients who need advanced treatment are referred to partner hospitals in Kathmandu and Patan, with follow-up supported by local volunteers.",
      category: "Healthcare",
      status: "published",
      featuredImage: img("/images/hero-himalayan-village.png", "himalayan-health-camp.png", "2.4 MB"),
      seoTitle: "Mobile Health Camps in Remote Himalaya | ANHBA",
      seoDescription: "Mobile health camps provide medical care to remote Himalayan communities across Nepal.",
      updatedAt: "18 Dec 2026",
      updatedBy: "Anju Lama",
      meta: { location: "Humla & Dolpa", beneficiaries: "3,400 patients" },
    },
    {
      id: "work-003",
      module: "work",
      title: "Monastery Restoration & Preservation",
      slug: "monastery-restoration-and-preservation",
      excerpt: "Working with monastic communities to conserve historic buildings and sacred art.",
      body:
        "Together with monastery committees, the Association documents historic structures, supports skilled restoration work and preserves traditional murals and statues.\n\nLocal craftspeople are trained in conservation methods so that skills stay within the community.",
      category: "Heritage & Culture",
      status: "published",
      featuredImage: img("/images/buddhist-heritage-monasteries.png", "monastery-restoration.png", "1.6 MB"),
      seoTitle: "Monastery Restoration & Preservation | ANHBA",
      seoDescription: "Preserving Himalayan monasteries and sacred art with local monastic communities.",
      updatedAt: "15 Dec 2026",
      updatedBy: "Suman Shrestha",
      meta: { location: "Solukhumbu & Mustang", beneficiaries: "8 monasteries" },
    },
    {
      id: "work-004",
      module: "work",
      title: "Winter Relief Distribution",
      slug: "winter-relief-distribution",
      excerpt: "Blankets, warm clothing and food supplies delivered to highland families before winter.",
      body:
        "Each autumn, volunteers pack and deliver winter kits to families in high-altitude settlements. Kits include blankets, wool clothing, rice, lentils and cooking fuel.\n\nDistribution is planned with ward offices and local elders so that the most vulnerable households are reached first.",
      category: "Humanitarian Relief",
      status: "published",
      featuredImage: img("/images/himalayan-valley-placeholder.png", "winter-relief-distribution.png", "1.2 MB"),
      seoTitle: "Winter Relief Distribution | ANHBA",
      seoDescription: "Winter relief supplies for highland families across remote districts of Nepal.",
      updatedAt: "12 Dec 2026",
      updatedBy: "Dawa Phuti Sherpa",
      meta: { location: "Dolakha & Ramechhap", beneficiaries: "640 families" },
    },
    {
      id: "work-005",
      module: "work",
      title: "Child Welfare & Nutrition Support",
      slug: "child-welfare-and-nutrition-support",
      excerpt: "Nutrition, school meals and welfare support for orphaned and vulnerable children.",
      body:
        "The Child Welfare programme supports orphaned and economically vulnerable children with nutritious meals, school supplies and regular health checks.\n\nGuardians and hostel wardens receive guidance on child protection and wellbeing.",
      category: "Child Welfare",
      status: "draft",
      featuredImage: img("/images/community-placeholder.png", "child-welfare.png", "860 KB"),
      seoTitle: "Child Welfare & Nutrition Support | ANHBA",
      seoDescription: "Nutrition and welfare support for vulnerable children in Nepal.",
      updatedAt: "10 Dec 2026",
      updatedBy: "Dawa Phuti Sherpa",
      meta: { location: "Kathmandu Valley", beneficiaries: "145 children" },
    },
    {
      id: "work-006",
      module: "work",
      title: "Heritage Literacy for Novices",
      slug: "heritage-literacy-for-novices",
      excerpt: "Study circles introducing novice monks to Himalayan Buddhist history and culture.",
      body:
        "Heritage Literacy sessions give novice monks and nuns structured lessons in Buddhist history, art and the cultural heritage of the Himalaya.\n\nThe programme works with monastic teachers and publishes learning materials in Nepali and Tibetan.",
      category: "Education",
      status: "published",
      featuredImage: img("/images/monastery-novices-courtyard.png", "novices-courtyard.png", "1.4 MB"),
      seoTitle: "Heritage Literacy for Novices | ANHBA",
      seoDescription: "Heritage literacy classes for novice monks and nuns in Nepal.",
      updatedAt: "22 Dec 2026",
      updatedBy: "Suman Shrestha",
      meta: { location: "Boudha", beneficiaries: "90 novices" },
    },
    {
      id: "work-007",
      module: "work",
      title: "Clean Water for Highland Villages",
      slug: "clean-water-for-highland-villages",
      excerpt: "Community-led water systems bringing safe drinking water closer to home.",
      body:
        "The Clean Water project builds and repairs pipelines, storage tanks and public taps together with village water users' committees.\n\nLocal technicians are trained so that repairs can be carried out in the village.",
      category: "Humanitarian Relief",
      status: "draft",
      featuredImage: img("/images/himalayan-valley-placeholder.png", "clean-water-project.png", "1.3 MB"),
      seoTitle: "Clean Water for Highland Villages | ANHBA",
      seoDescription: "Safe drinking water projects in remote Himalayan villages.",
      updatedAt: "08 Dec 2026",
      updatedBy: "Dawa Phuti Sherpa",
      meta: { location: "Rasuwa", beneficiaries: "1,100 people" },
    },
  ];

  const heritage: ContentItem[] = [
    {
      id: "her-001",
      module: "heritage",
      title: "The Living Heritage of Himalayan Monasteries",
      slug: "living-heritage-of-himalayan-monasteries",
      excerpt: "How monasteries continue to serve as centres of learning, practice and community life.",
      body:
        "Himalayan monasteries are far more than places of worship. For centuries they have been schools, libraries, clinics and community halls, sustaining language, art and scholarship in the high mountains.\n\nToday many monasteries are adapting to rapid change — new roads, migration and tourism — while keeping their daily traditions alive.",
      category: "Monasteries",
      status: "published",
      featuredImage: img("/images/buddhist-heritage-hero-monastery.png", "heritage-hero-monastery.png", "2.1 MB"),
      seoTitle: "Living Heritage of Himalayan Monasteries | ANHBA",
      seoDescription: "The role of Himalayan monasteries as living centres of learning and culture.",
      updatedAt: "18 Dec 2026",
      updatedBy: "Suman Shrestha",
      meta: { period: "17th century – present", region: "Mustang" },
    },
    {
      id: "her-002",
      module: "heritage",
      title: "Living Traditions of the Himalayan Valleys",
      slug: "living-traditions-of-the-himalayan-valleys",
      excerpt: "Festivals, music and craft traditions that hold communities together.",
      body:
        "From masked monastic dances to village harvest festivals, the traditions of the Himalayan valleys mark the seasons and bind generations together.\n\nMany of these practices survive only through the dedication of local performers and craftspeople, who pass their skills on within families and communities.",
      category: "Living Traditions",
      status: "published",
      featuredImage: img("/images/buddhist-heritage-living-traditions.jpeg", "heritage-living-traditions.jpeg", "1.7 MB"),
      seoTitle: "Living Traditions of the Himalayan Valleys | ANHBA",
      seoDescription: "Festivals, music and craft traditions of Nepal's Himalayan communities.",
      updatedAt: "14 Dec 2026",
      updatedBy: "Dawa Phuti Sherpa",
      meta: { period: "Contemporary", region: "Solukhumbu" },
    },
    {
      id: "her-003",
      module: "heritage",
      title: "Art and Culture of Himalayan Buddhism",
      slug: "art-and-culture-of-himalayan-buddhism",
      excerpt: "Thangka painting, sculpture and ritual art as expressions of Buddhist teaching.",
      body:
        "Himalayan Buddhist art is a teaching in form. Murals, thangkas and sculptures use precise gestures, colours and symbols to convey philosophy and story.\n\nArtists apprentice for years to learn these traditions, which are now supported by restoration workshops and monastic commissions.",
      category: "Art & Culture",
      status: "published",
      featuredImage: img("/images/buddhist-heritage-art-culture.jpeg", "heritage-art-culture.jpeg", "1.9 MB"),
      seoTitle: "Art and Culture of Himalayan Buddhism | ANHBA",
      seoDescription: "Thangka painting, sculpture and ritual art in the Himalayan Buddhist tradition.",
      updatedAt: "11 Dec 2026",
      updatedBy: "Suman Shrestha",
      meta: { period: "15th – 20th century", region: "Kathmandu Valley" },
    },
    {
      id: "her-004",
      module: "heritage",
      title: "Wisdom of the Buddhist Tradition",
      slug: "wisdom-of-the-buddhist-tradition",
      excerpt: "Compassion, interdependence and ethics — the enduring principles of Buddhist thought.",
      body:
        "Buddhist wisdom centres on compassion, interdependence and the pursuit of understanding. These principles remain deeply relevant to education, community life and care for the environment.\n\nThis draft article explores how classic teachings are studied and practised in Nepal today.",
      category: "Wisdom & Philosophy",
      status: "draft",
      featuredImage: img("/images/buddhist-heritage-wisdom.png", "heritage-wisdom.png", "1.2 MB"),
      seoTitle: "Wisdom of the Buddhist Tradition | ANHBA",
      seoDescription: "Introducing the core principles of Buddhist wisdom and practice.",
      updatedAt: "09 Dec 2026",
      updatedBy: "Dawa Phuti Sherpa",
      meta: { period: "Classical", region: "Nepal" },
    },
    {
      id: "her-005",
      module: "heritage",
      title: "Sacred Festivals and Their Meanings",
      slug: "sacred-festivals-and-their-meanings",
      excerpt: "The stories and meanings behind the Himalayan Buddhist festival calendar.",
      body:
        "The Himalayan Buddhist year is marked by festivals that celebrate key moments in Buddhist history and the lives of great teachers.\n\nEach festival is also a community occasion, bringing together families, monasteries and villages.",
      category: "Living Traditions",
      status: "published",
      featuredImage: img("/images/heritage-path-placeholder.png", "heritage-festivals.png", "980 KB"),
      seoTitle: "Sacred Festivals and Their Meanings | ANHBA",
      seoDescription: "The meanings behind the Himalayan Buddhist festival calendar.",
      updatedAt: "05 Dec 2026",
      updatedBy: "Suman Shrestha",
      meta: { period: "Annual", region: "Himalayan Nepal" },
    },
  ];

  const impact: ContentItem[] = [
    {
      id: "imp-001",
      module: "impact",
      title: "Children receiving quality education",
      slug: "children-receiving-quality-education",
      excerpt: "Scholarships and school support keeping children in the classroom.",
      body:
        "Through scholarships, school meals and learning materials, hundreds of children from disadvantaged Himalayan families now attend school full time.\n\nRegular monitoring with teachers and guardians shows improved attendance and stronger learning outcomes.",
      category: "Education",
      status: "published",
      featuredImage: img("/images/buddha-academy-school-courtyard.png", "impact-education.png", "1.8 MB"),
      seoTitle: "Children Receiving Quality Education | ANHBA Impact",
      seoDescription: "Hundreds of children supported through scholarships and school programmes.",
      updatedAt: "19 Dec 2026",
      updatedBy: "Suman Shrestha",
      meta: { metric: "450", metricLabel: "children in school", verified: "true" },
    },
    {
      id: "imp-002",
      module: "impact",
      title: "Patients treated at mobile health camps",
      slug: "patients-treated-at-mobile-health-camps",
      excerpt: "Consultations, medicines and referrals delivered to remote settlements.",
      body:
        "Mobile health camps have provided thousands of consultations in villages that are many days' walk from the nearest hospital.\n\nPatients requiring surgery or specialist care are referred to partner hospitals and supported through follow-up.",
      category: "Healthcare",
      status: "published",
      featuredImage: img("/images/hero-himalayan-village.png", "impact-health.png", "2.4 MB"),
      seoTitle: "Patients Treated at Mobile Health Camps | ANHBA Impact",
      seoDescription: "Thousands of patients treated at mobile health camps in remote Nepal.",
      updatedAt: "16 Dec 2026",
      updatedBy: "Anju Lama",
      meta: { metric: "12,000", metricLabel: "patients treated", verified: "true" },
    },
    {
      id: "imp-003",
      module: "impact",
      title: "Monasteries conserved with community stewardship",
      slug: "monasteries-conserved-with-community-stewardship",
      excerpt: "Historic monastery buildings and sacred art protected with local craftspeople.",
      body:
        "Restoration work is carried out with monastic committees and local craftspeople, using techniques that respect the original building traditions.\n\nEach site receives a maintenance plan and training for community caretakers.",
      category: "Heritage",
      status: "published",
      featuredImage: img("/images/buddhist-heritage-monasteries.png", "impact-heritage.png", "1.6 MB"),
      seoTitle: "Monasteries Conserved | ANHBA Impact",
      seoDescription: "Historic monasteries conserved with community stewardship.",
      updatedAt: "13 Dec 2026",
      updatedBy: "Suman Shrestha",
      meta: { metric: "8", metricLabel: "monasteries supported", verified: "true" },
    },
    {
      id: "imp-004",
      module: "impact",
      title: "Remote villages reached during winter",
      slug: "remote-villages-reached-during-winter",
      excerpt: "Winter relief kits reaching highland communities before the snow.",
      body:
        "Relief teams and local volunteers reach highland settlements before roads are closed by snow, delivering blankets, warm clothing and food supplies.\n\nDistribution lists are prepared with ward offices so that support reaches the most vulnerable households.",
      category: "Community",
      status: "published",
      featuredImage: img("/images/himalayan-valley-placeholder.png", "impact-winter.png", "1.2 MB"),
      seoTitle: "Remote Villages Reached During Winter | ANHBA Impact",
      seoDescription: "Winter relief reaching remote Himalayan villages before the snow.",
      updatedAt: "12 Dec 2026",
      updatedBy: "Dawa Phuti Sherpa",
      meta: { metric: "24", metricLabel: "villages reached", verified: "true" },
    },
    {
      id: "imp-005",
      module: "impact",
      title: "Scholarships awarded to novice monks",
      slug: "scholarships-awarded-to-novice-monks",
      excerpt: "Educational support for young monks and nuns in monastic schools.",
      body:
        "Scholarships support novice monks and nuns with textbooks, stationery and study materials.\n\nThis story is being prepared and will be published once the final figures are confirmed.",
      category: "Education",
      status: "draft",
      featuredImage: img("/images/monastery-novices-courtyard.png", "impact-novices.png", "1.4 MB"),
      seoTitle: "Scholarships Awarded to Novice Monks | ANHBA Impact",
      seoDescription: "Educational scholarships for novice monks and nuns in Nepal.",
      updatedAt: "07 Dec 2026",
      updatedBy: "Dawa Phuti Sherpa",
      meta: { metric: "60", metricLabel: "scholarships awarded", verified: "false" },
    },
  ];

  const news: ContentItem[] = [
    {
      id: "news-013",
      module: "news",
      title: "The Journey of All Nepal Himalayan Buddhist Association: A Legacy of Heritage, Compassion and Service",
      slug: "journey-of-all-nepal-himalayan-buddhist-association",
      excerpt: "Established in 2037 B.S., the All Nepal Himalayan Buddhist Association preserves Himalayan Buddhist heritage and serves communities across Nepal.",
      body: `The All Nepal Himalayan Buddhist Association (ANHBA), also known as Akhil Nepal Himali Boudha Sangh, was established in 2037 B.S. with a vision of preserving Buddhist heritage, promoting Himalayan Buddhist traditions and contributing to the well-being of society.

Rooted in the timeless values of Buddhist wisdom, compassion, peace and humanity, the Association represents a commitment to protecting cultural identity while supporting the needs and aspirations of communities across Nepal.

## A Foundation Rooted in Buddhist Values

Buddhism has a deep historical and cultural connection with Nepal, particularly among Himalayan communities whose traditions, philosophy, monasteries, languages and cultural practices have been passed down through generations.

The Association was established with the purpose of protecting and promoting this valuable heritage. It recognizes that preserving Buddhism is not limited to maintaining religious institutions or historical places. It also means protecting knowledge, traditions, cultural identity and the values of compassion and wisdom for future generations.

## Commitment to Education and Child Welfare

Education is an essential part of the Association's commitment to society.

Recognizing that many children face social and economic barriers to education, the Association has pursued an educational vision that gives particular importance to orphaned children and children from economically disadvantaged backgrounds.

One important expression of this commitment is Buddha Academy Boarding High School, an educational initiative of the Association.

The Academy reflects the belief that every child deserves an opportunity to learn, grow and build a better future, regardless of their background or religious beliefs.

## A Place for Learning, Culture and Community

The Association has an institutional presence in the Bahundhara–Nayabasti area of Boudha, Kathmandu, where it owns approximately 18 ropani of land, including a school building and a monastery.

This property represents an important foundation for the Association's educational, cultural and community-related vision.

The Association seeks to develop and utilize its institutional resources in ways that support education, cultural preservation and the well-being of society.

## Expanding the Vision Beyond Cultural Preservation

The Association believes that Buddhist compassion and humanity should be reflected in practical service to people.

Its broader vision includes supporting access to healthcare, encouraging medical assistance for underserved communities, promoting humanitarian initiatives and contributing to community development across Nepal.

Particular importance is placed on people living in remote Himalayan regions, rural communities and areas where access to essential services may be limited.

These commitments represent the Association's continuing objectives and long-term vision.

## An Inclusive Commitment to All Humanity

Although rooted in Buddhist philosophy and Himalayan cultural heritage, the Association's humanitarian commitment is not restricted by religion, caste, ethnicity, gender or geographical location.

It believes that compassion, dignity, equality and respect belong to everyone.

The Association welcomes cooperation and meaningful engagement with individuals, communities, institutions and organizations that share its commitment to education, cultural preservation, healthcare and humanitarian development.

## Looking Towards the Future

As the Association continues its journey, its vision remains centred on preserving valuable heritage while responding to the changing needs of society.

It seeks to strengthen its educational initiatives, encourage the preservation of Buddhist culture, support underserved communities and build meaningful cooperation for the benefit of future generations.

Guided by the wisdom of the past and the responsibilities of the present, the Association remains committed to creating a future where heritage is respected, opportunities are expanded and compassion guides collective action.

## Closing Statement

> Our journey is rooted in heritage, guided by wisdom and strengthened by compassion. We believe that preserving our identity and serving humanity are responsibilities that must move forward together.
>
> **Compassion Beyond Boundaries.**`,
      category: "Association News",
      status: "published",
      featuredImage: img("/images/monastery-novices-courtyard.png", "association-journey-monastery.png", "1.6 MB"),
      seoTitle: "The Journey of All Nepal Himalayan Buddhist Association: A Legacy of Heritage, Compassion and Service | ANHBA",
      seoDescription: "Established in 2037 B.S., the All Nepal Himalayan Buddhist Association preserves Himalayan Buddhist heritage and serves communities across Nepal.",
      updatedAt: "30 Dec 2026",
      updatedBy: "Tenzing Dorje Lama",
      meta: { publishDate: "30 Dec 2026", location: "Boudha, Kathmandu" },
    },
    {
      id: "news-014",
      module: "news",
      title: "Preserving Himalayan Buddhist Heritage for Future Generations",
      slug: "preserving-himalayan-buddhist-heritage",
      excerpt: "Discover the importance of protecting Buddhist philosophy, Himalayan traditions, monasteries, cultural identity and spiritual heritage for future generations.",
      body: `Nepal holds a special place in the history of Buddhism as the birthplace of Siddhartha Gautama, Lord Buddha. For centuries, the Himalayan region has been home to monasteries, scholars, artists and communities whose lives have been shaped by Buddhist wisdom. The All Nepal Himalayan Buddhist Association believes that this heritage is a living inheritance — one that must be understood, protected and carried forward for the generations still to come.

## A Heritage That Lives in Everyday Life

Himalayan Buddhist heritage is expressed not only in temples and monasteries, but also in language, traditional art, music, festivals, rituals, architecture and the everyday practices of communities across the mountains. These traditions have been passed down from generation to generation, often quietly, through families, monastic centres and village life.

This is why the Association speaks of heritage as something living. It is not simply a memory of the past. It is a source of identity, guidance and strength that continues to shape how people understand themselves and their place in the world.

## Why Preservation Matters

Preserving Buddhist heritage is an important part of protecting Nepal's cultural and spiritual identity. When traditions fade — whether a language, an art form, a ritual or a teaching — knowledge that took centuries to develop can be lost with them.

The Association recognises that preserving Buddhism is not limited to maintaining religious institutions or historical places. It also means protecting knowledge, traditions, cultural identity and the values of compassion and wisdom that inspire them. Culture is closely connected to well-being: a community that understands its heritage is better able to face the changes of the modern world with confidence and dignity.

## Protecting the Places That Hold Memory

Monasteries, stupas and sacred sites are among the most visible expressions of Himalayan Buddhist heritage. They are places of learning, worship, hospitality and community life, and they hold the memory of generations.

The Association's objectives include supporting the preservation and development of Buddhist monasteries, schools and cultural institutions. Its institutional presence in the Bahundhara–Nayabasti area of Boudha, Kathmandu, includes approximately 18 ropani of land with a school building and a monastery — a foundation the Association seeks to develop and use in ways that support education, cultural preservation and the well-being of society.

## Keeping Knowledge and Traditions Alive

Heritage survives through people. Buddhist philosophy, teachings, traditional craftsmanship, thangka painting, ritual music, language and festival traditions are all passed on through human relationships — from teacher to student, from elder to child, from one generation to the next.

The Association is committed to promoting Buddhist teaching and Himalayan Buddhist traditions for present and future generations. It believes that cultural preservation requires awareness, education, respect and the active participation of communities themselves. Protection and promotion of this heritage is the first of the Association's core objectives, and it runs through every other area of its work.

## Passing Wisdom to Future Generations

The future of this heritage depends on children and young people. When they have the opportunity to learn about their history, culture and values, they are better prepared to carry them forward with understanding rather than only habit.

Buddha Academy Boarding High School, an educational initiative of the Association, reflects this vision. Its educational approach is rooted in kindness, discipline, respect, cultural understanding and the importance of living together in harmony. Through education, young people are encouraged to develop wisdom alongside knowledge and to see their heritage as a source of pride and responsibility.

## A Shared Responsibility

Preserving heritage cannot be achieved by one organisation alone. It is a responsibility shared by families, communities, monasteries, schools, researchers, well-wishers and friends of Himalayan culture around the world.

The Association welcomes cooperation and meaningful engagement with individuals, communities, institutions and organisations that share its commitment to cultural preservation and the values of wisdom, compassion and peace. Protecting heritage and serving humanity are complementary responsibilities that the Association believes must move forward together.

> Preserving our heritage today is an act of compassion for tomorrow.
>
> **Preserving Heritage. Empowering People. Serving Humanity.**`,
      category: "Buddhist Heritage",
      status: "published",
      featuredImage: img("/images/news-preserving-himalayan-heritage.png", "preserving-himalayan-heritage.png", "2.3 MB"),
      seoTitle: "Preserving Himalayan Buddhist Heritage for Future Generations | ANHBA",
      seoDescription: "Discover the importance of protecting Buddhist philosophy, Himalayan traditions, monasteries, cultural identity and spiritual heritage for future generations.",
      updatedAt: "30 Dec 2026",
      updatedBy: "Tenzing Dorje Lama",
      meta: { publishDate: "30 Dec 2026", location: "Boudha, Kathmandu" },
    },
    {
      id: "news-015",
      module: "news",
      title: "Buddha Academy — Education with Compassion",
      slug: "buddha-academy-education-with-compassion",
      excerpt: "Learn about the educational vision of Buddha Academy Boarding High School and the Association's commitment to creating educational opportunities for children.",
      body: `Education is one of the most important foundations for a better future. Every child deserves the opportunity to learn, develop their abilities and build a life with dignity. For the All Nepal Himalayan Buddhist Association, education and child welfare are not separate from its values — they are the way those values become practical.

An important expression of this commitment is Buddha Academy Boarding High School, an educational initiative of the Association.

## An Educational Initiative Rooted in Values

Buddha Academy Boarding High School was established with a vision of nurturing young minds through education, compassion and Buddhist values. It reflects the Association's belief that every child deserves an opportunity to learn, grow and build a better future, regardless of their background or religious beliefs.

The Academy is committed to promoting education and creating opportunities for children, particularly those who are orphaned or from economically disadvantaged backgrounds. It welcomes children from all backgrounds and seeks to contribute to a more educated, compassionate and inclusive society.

## Education with Compassion

Many children in Nepal face social and economic barriers to education. The Association believes that a child's background should never become a barrier to learning and opportunity.

That is why the Academy's vision gives particular importance to children who need support the most. Its approach is guided by compassion — seeing each child with dignity, recognising their potential and encouraging them to develop their abilities with confidence.

## Learning Beyond the Classroom

The Academy believes that education should develop not only academic knowledge but also character, responsibility and respect for others. Its educational philosophy emphasises:

- Learning and personal development.
- Kindness, discipline and mutual respect.
- Cultural understanding and social harmony.
- Confidence, creativity and responsible citizenship.
- Equal respect for children from all backgrounds.

These principles shape the way the Academy seeks to create an environment where children are treated with dignity, encouraged to ask questions and guided towards a positive future.

## Values That Shape Daily Life

Inspired by Buddhist values, the Academy recognises the importance of compassion, honesty, discipline, mindfulness and respect for all living beings. These values are not treated as abstract ideas. They are intended to encourage children to develop a thoughtful approach to life, to understand others and to contribute positively to the society around them.

Learning, kindness and cultural understanding belong together. The Academy seeks to cultivate an atmosphere in which children from different backgrounds live and learn together in harmony.

## A Foundation for the Future

The Association's institutional presence in the Bahundhara–Nayabasti area of Boudha, Kathmandu, includes approximately 18 ropani of land with a school building and a monastery. This property represents an important foundation for the Association's educational, cultural and community-related vision.

The Association seeks to develop and utilise these institutional resources in ways that support education, cultural preservation and the well-being of society. Its long-term objective is to contribute to a society where a child's background does not become a barrier to education and opportunity.

## An Invitation to Cooperate

Meaningful education is built through cooperation. The Association welcomes individuals, organisations, well-wishers and partners who share its commitment to education and child welfare, and it is always open to meaningful conversations about how to create opportunities for children.

Every child deserves an environment where they can learn, grow and discover their potential.

> Education with Compassion, Learning with Purpose.
>
> **Every child deserves an opportunity to learn, grow and build a better future.**`,
      category: "Education",
      status: "published",
      featuredImage: img("/images/news-buddha-academy-education.png", "buddha-academy-education.png", "2.5 MB"),
      seoTitle: "Buddha Academy — Education with Compassion | ANHBA",
      seoDescription: "Learn about the educational vision of Buddha Academy Boarding High School and the Association's commitment to creating educational opportunities for children.",
      updatedAt: "30 Dec 2026",
      updatedBy: "Tenzing Dorje Lama",
      meta: { publishDate: "30 Dec 2026", location: "Boudha, Kathmandu" },
    },
    {
      id: "news-016",
      module: "news",
      title: "Extending Healthcare and Support to Underserved Communities",
      slug: "healthcare-and-community-support",
      excerpt: "Explore the Association's vision of encouraging healthcare access, medical assistance and support for people living in remote and underserved communities.",
      body: `Good health is fundamental to human dignity. Yet for many people in Nepal — especially in remote Himalayan regions and underserved rural communities — access to basic healthcare remains a significant challenge. The All Nepal Himalayan Buddhist Association believes that compassion must express itself in practical care for people, and its vision includes encouraging better access to healthcare and medical assistance for those who need it most.

## The Challenge of Access

In remote and underserved communities, simple needs can become serious difficulties. Distance from hospitals and clinics, challenging terrain, limited transport, and a shortage of health workers can delay care, raise costs and discourage people from seeking help early.

The Association recognises that healthcare access is not only a question of infrastructure. Dignity, awareness and trust also matter. People are more likely to seek care when they feel respected, informed and supported.

## Healthcare as an Expression of Compassion

The Association's commitment to healthcare grows directly from its Buddhist values of compassion, wisdom and service to humanity. It believes that care should be offered without discrimination — regardless of religion, caste, ethnicity, gender or geographical location.

Among the Association's core objectives is to encourage access to healthcare and medical assistance for underserved and remote communities. This objective expresses the belief that helping others and improving human well-being are meaningful responsibilities.

## Working Through Cooperation

Improving access to healthcare is too large a task for any single organisation. The Association seeks to encourage initiatives and cooperation that can help improve access to healthcare and medical assistance, especially in rural and remote areas of Nepal.

It aspires to work with individuals, institutions and responsible partners — including medical professionals, community groups, social organisations and well-wishers — who share its commitment to health and human dignity. Cooperation and awareness are central to the Association's approach to serving society.

## From Awareness to Assistance

The Association understands healthcare support in a broad sense. It includes practical medical assistance and support for people facing healthcare challenges. It also includes health awareness — helping communities understand prevention, well-being and when to seek care.

Its vision is to contribute towards healthier communities where people can access the care and support they need, with dignity and hope. Even small acts of care, offered consistently and respectfully, can make a meaningful difference in the lives of individuals and families.

## Serving People Across Nepal

The Association's vision extends beyond its home in Boudha, Kathmandu. It believes that meaningful social development requires attention to communities in cities, villages, remote Himalayan regions and underserved parts of Nepal.

Particular importance is placed on people living in remote Himalayan regions, rural communities and areas where access to essential services may be limited. Its commitment is to support initiatives that improve access to healthcare and to extend support to people who need it most.

## An Ongoing Commitment

The Association presents these commitments as continuing objectives and a long-term vision, not as claims of finished work. Building healthier communities takes patience, partnership and sustained effort.

The Association therefore welcomes cooperation and meaningful engagement from those who share its commitment to healthcare and humanitarian development. Guided by the values of compassion and service, it seeks to be part of a shared effort to extend care and support to underserved communities across Nepal.

> Caring for the health of others is one of the most direct ways that compassion becomes action.
>
> **Compassion Beyond Boundaries.**`,
      category: "Healthcare",
      status: "published",
      featuredImage: img("/images/news-healthcare-and-community-support.png", "healthcare-and-community-support.png", "2.6 MB"),
      seoTitle: "Extending Healthcare and Support to Underserved Communities | ANHBA",
      seoDescription: "Explore the Association's vision of encouraging healthcare access, medical assistance and support for people living in remote and underserved communities.",
      updatedAt: "30 Dec 2026",
      updatedBy: "Tenzing Dorje Lama",
      meta: { publishDate: "30 Dec 2026", location: "Boudha, Kathmandu" },
    },
    {
      id: "news-017",
      module: "news",
      title: "Compassion Beyond Boundaries — Serving Humanity",
      slug: "compassion-beyond-boundaries",
      excerpt: "Understand the Association's inclusive commitment to humanitarian development, community well-being and service to people regardless of their background.",
      body: `At the heart of the All Nepal Himalayan Buddhist Association's identity is a simple conviction: compassion has no boundaries. Although the Association is rooted in Buddhist philosophy and Himalayan cultural heritage, its humanitarian commitment is not restricted by religion, caste, ethnicity, gender or geographical location. It believes that compassion, dignity, equality and respect belong to everyone.

## A Commitment Rooted in Buddhist Values

Buddhist wisdom, compassion, peace and humanity are not only teachings to be studied. They are values to be practiced in the way people treat one another. The Association believes that helping others and improving human well-being are meaningful responsibilities.

Its work is guided by six values: compassion, wisdom, equality and inclusion, peace and harmony, service to humanity, and cultural preservation. Together, they describe a vision of a society where people care for one another and live together with mutual respect.

## Serving People Regardless of Background

The Association believes that every individual deserves dignity, respect and equal opportunities, regardless of background or belief. This commitment is the foundation of its humanitarian work.

Its inclusive approach welcomes and serves people from all communities. It also welcomes cooperation and meaningful engagement with individuals, communities, institutions and organisations — whatever their own background — that share its commitment to education, cultural preservation, healthcare and humanitarian development.

## What Humanitarian Development Means

A compassionate society is built when people support one another and work together for the common good. The Association believes in the importance of humanitarian assistance, community cooperation and initiatives that improve people's quality of life.

Its vision includes encouraging support for vulnerable communities, promoting inclusion and contributing to opportunities that strengthen social well-being across Nepal. The Association aspires to work with individuals, institutions and responsible partners to extend meaningful support where it is needed.

## Community Well-being and Shared Responsibility

Communities are strongest when people look out for one another. The Association encourages mutual understanding, peaceful coexistence and respect among different communities and cultures, and it believes that cultural understanding, education, healthcare and humanitarian service can bring people closer together.

Building a more compassionate society is a shared responsibility. It involves families, neighbours, community groups, institutions and partners at every level — each contributing what they can with kindness and respect.

## Preserving Identity While Serving Humanity

For the Association, preserving heritage and serving humanity are complementary responsibilities that must move forward together. Guided by the wisdom of the past and responding to the needs of the present, the Association remains committed to protecting cultural identity while contributing to the well-being of society.

This balance is reflected in every area of its work: education, healthcare, cultural preservation and humanitarian development. Cultural roots give direction and identity; service gives those values expression in the world.

## An Invitation to Cooperate

The Association is always open to meaningful conversations, new partnerships and opportunities to work together. It invites individuals, organisations, well-wishers and friends who share its vision to join in this journey of compassion and service.

Whether through collaboration, knowledge, resources or support, shared effort can help extend opportunities and hope to more communities across Nepal.

> Our journey is rooted in heritage, guided by wisdom and strengthened by compassion. We believe that preserving our identity and serving humanity are responsibilities that must move forward together.
>
> **Compassion Beyond Boundaries.**`,
      category: "Humanitarian Activities",
      status: "published",
      featuredImage: img("/images/news-compassion-beyond-boundaries.png", "compassion-beyond-boundaries.png", "2.6 MB"),
      seoTitle: "Compassion Beyond Boundaries — Serving Humanity | ANHBA",
      seoDescription: "Understand the Association's inclusive commitment to humanitarian development, community well-being and service to people regardless of their background.",
      updatedAt: "30 Dec 2026",
      updatedBy: "Tenzing Dorje Lama",
      meta: { publishDate: "30 Dec 2026", location: "Boudha, Kathmandu" },
    },
  ];

  const gallerySeeds: Array<[string, string, string, string, string, string, string]> = [
    ["Boudha Stupa at Dawn", "Morning prayers around the stupa in Boudha, Kathmandu.", "Monasteries", "/images/buddhist-heritage-hero-monastery.png", "boudha-stupa-dawn.png", "2.1 MB", "22 Dec 2026"],
    ["Hilltop Monastery, Solukhumbu", "A monastery overlooking the valley in Solukhumbu district.", "Monasteries", "/images/monastery-placeholder.png", "hilltop-monastery.png", "1.5 MB", "21 Dec 2026"],
    ["Monastery Courtyard, Boudha", "Restoration work in progress at a monastery courtyard.", "Monasteries", "/images/buddhist-heritage-monasteries.png", "monastery-courtyard.png", "1.6 MB", "20 Dec 2026"],
    ["Buddha Academy Morning Assembly", "Students gather for the morning assembly in the school courtyard.", "Education", "/images/buddha-academy-school-courtyard.png", "school-morning-assembly.png", "1.8 MB", "19 Dec 2026"],
    ["Novices in the Study Courtyard", "Novice monks revising their lessons between classes.", "Education", "/images/monastery-novices-courtyard.png", "novices-study-courtyard.png", "1.4 MB", "18 Dec 2026"],
    ["Classroom Reading Session", "A reading session with students at Buddha Academy.", "Education", "/images/community-placeholder.png", "classroom-reading-session.png", "860 KB", "16 Dec 2026"],
    ["Winter Relief Distribution", "Volunteers prepare winter kits for highland families.", "Community", "/images/hero-himalayan-village.png", "winter-relief-distribution.png", "2.4 MB", "12 Dec 2026"],
    ["Village Health Camp", "A mobile health camp in a remote Himalayan settlement.", "Community", "/images/himalayan-valley-placeholder.png", "village-health-camp.png", "1.2 MB", "10 Dec 2026"],
    ["Community Kitchen, Kathmandu", "Meals prepared for children at the community kitchen.", "Community", "/images/community-placeholder.png", "community-kitchen.png", "900 KB", "08 Dec 2026"],
    ["Traditional Thangka Detail", "A detail of a hand-painted thangka in Boudha.", "Heritage", "/images/buddhist-heritage-art-culture.jpeg", "thangka-detail.jpeg", "1.9 MB", "06 Dec 2026"],
    ["Living Traditions Festival", "Dance and music at a Himalayan festival.", "Heritage", "/images/buddhist-heritage-living-traditions.jpeg", "living-traditions-festival.jpeg", "1.7 MB", "04 Dec 2026"],
    ["Wisdom Teachings", "A teaching session with monks in the prayer hall.", "Heritage", "/images/buddhist-heritage-wisdom.png", "wisdom-teachings.png", "1.2 MB", "02 Dec 2026"],
    ["Heritage Trail, Mustang", "A traditional path through a Himalayan village.", "Heritage", "/images/heritage-path-placeholder.png", "heritage-trail.png", "980 KB", "28 Nov 2026"],
    ["Annual General Assembly", "Members at the Annual General Assembly in Boudha.", "Events", "/images/community-placeholder.png", "annual-general-assembly.png", "940 KB", "18 Dec 2026"],
    ["Founder's Day Celebration", "Students perform at the Founder's Day celebration.", "Events", "/images/buddha-academy-school-courtyard.png", "founders-day-celebration.png", "1.8 MB", "14 Dec 2026"],
    ["Prayer Flags over the Valley", "Prayer flags strung across a highland valley.", "Monasteries", "/images/hero-himalayan-village.png", "prayer-flags-valley.png", "2.4 MB", "30 Nov 2026"],
    ["Teachers' Training Workshop", "Teachers preparing new learning materials together.", "Community", "/images/community-placeholder.png", "teachers-training-workshop.png", "880 KB", "24 Nov 2026"],
    ["Library Corner Opening", "Opening of a small library corner for novices.", "Education", "/images/monastery-novices-courtyard.png", "library-corner-opening.png", "1.4 MB", "20 Nov 2026"],
    ["Sacred Art Restoration", "Craftspeople restoring a traditional mural.", "Heritage", "/images/buddhist-heritage-art-culture.jpeg", "sacred-art-restoration.jpeg", "1.9 MB", "12 Nov 2026"],
    ["Volunteer Orientation", "New volunteers at the orientation session.", "Events", "/images/himalayan-valley-placeholder.png", "volunteer-orientation.png", "1.2 MB", "30 Oct 2026"],
    ["Evening Chants", "Evening prayers at a monastery in the hills.", "Monasteries", "/images/buddhist-heritage-monasteries.png", "evening-chants.png", "1.6 MB", "18 Oct 2026"],
    ["Clean Water Project Inauguration", "The community inaugurates a new water tap.", "Community", "/images/himalayan-valley-placeholder.png", "clean-water-inauguration.png", "1.2 MB", "02 Oct 2026"],
  ];

  const gallery: GalleryImage[] = gallerySeeds.map(
    ([title, description, category, src, name, size, uploadedAt], index) => ({
      id: `gal-${String(index + 1).padStart(3, "0")}`,
      title,
      description,
      category,
      src,
      name,
      size,
      order: index + 1,
      uploadedAt,
    }),
  );

  const messages: ContactMessage[] = [
    {
      id: "msg-001",
      name: "Pema Dolker",
      email: "pema.dolker@example.org",
      phone: "+1 416 555 0132",
      country: "Canada",
      subject: "Volunteer teaching opportunity at Buddha Academy",
      message:
        "Tashi delek. I am a primary school teacher in Toronto and would like to spend two months volunteering at Buddha Academy next summer. Could you please share the volunteering requirements and the best time to apply?\n\nThank you for your work.",
      receivedAt: "29 Dec 2026, 08:45",
      status: "new",
    },
    {
      id: "msg-002",
      name: "Michael Brennan",
      email: "michael.brennan@example.org",
      phone: "+61 412 555 018",
      country: "Australia",
      subject: "Partnership proposal for mobile health camps",
      message:
        "Hello. Our small foundation is interested in co-funding one mobile health camp in Humla district next year. Could we arrange a short call to discuss costs and reporting?\n\nKind regards, Michael.",
      receivedAt: "28 Dec 2026, 17:20",
      status: "new",
    },
    {
      id: "msg-003",
      name: "Dr. Anita Koirala",
      email: "anita.koirala@example.org",
      phone: "+977 98 4112 3456",
      country: "Nepal",
      subject: "Medical volunteers for Humla health camp",
      message:
        "Namaste. I am a general physician at Patan Hospital and, together with two colleagues, would like to volunteer for the Humla health camp. Please let us know the dates and what supplies we should bring.",
      receivedAt: "28 Dec 2026, 11:05",
      status: "new",
    },
    {
      id: "msg-004",
      name: "Lobsang Tsering",
      email: "l.tsering@example.org",
      phone: "+44 7700 900412",
      country: "United Kingdom",
      subject: "Request for monastery restoration information",
      message:
        "Dear Association, I read about your monastery restoration work and would like to know which sites are currently being conserved and how the public can support a specific project.\n\nMany thanks.",
      receivedAt: "27 Dec 2026, 15:42",
      status: "new",
    },
    {
      id: "msg-005",
      name: "Suman Rai",
      email: "suman.rai@example.org",
      phone: "+977 98 4221 8890",
      country: "Nepal",
      subject: "Donation enquiry — winter relief",
      message:
        "Namaste. I would like to contribute to the winter relief distribution this year. Please share the ways I can donate from within Nepal and whether a receipt is provided.",
      receivedAt: "27 Dec 2026, 09:30",
      status: "read",
    },
    {
      id: "msg-006",
      name: "Dharma Foundation Office",
      email: "office@dharmafoundation.example.org",
      phone: "+49 30 555 0147",
      country: "Germany",
      subject: "Grant partnership for education programme",
      message:
        "Dear Sir or Madam, our foundation would like to learn more about the Buddha Academy Scholarship Programme and its reporting structure. Could you send the programme overview and annual figures?\n\nWith kind regards.",
      receivedAt: "26 Dec 2026, 14:10",
      status: "replied",
    },
    {
      id: "msg-007",
      name: "Tenzin Wangmo",
      email: "t.wangmo@example.org",
      phone: "+1 510 555 0176",
      country: "United States",
      subject: "Research collaboration on Himalayan Buddhism",
      message:
        "Hello, I am a doctoral researcher working on monastic education in the Himalaya. I would be grateful for permission to visit the heritage archive and interview monastic teachers.",
      receivedAt: "24 Dec 2026, 10:02",
      status: "replied",
    },
    {
      id: "msg-008",
      name: "Keiko Nakamura",
      email: "keiko.nakamura@example.org",
      phone: "+81 90 5550 1182",
      country: "Japan",
      subject: "Book donation for the academy library",
      message:
        "Dear Association, our community group has collected children's books in English and would like to donate them to the Buddha Academy library. Please advise where we can send them.",
      receivedAt: "23 Dec 2026, 16:18",
      status: "replied",
    },
    {
      id: "msg-009",
      name: "Roshan Tamang",
      email: "roshan.tamang@example.org",
      phone: "+977 98 4330 2275",
      country: "Nepal",
      subject: "Question about committee membership",
      message:
        "Namaste. I am from Pokhara and would like to know how the Association selects its general members and when applications are open.",
      receivedAt: "22 Dec 2026, 12:44",
      status: "read",
    },
    {
      id: "msg-010",
      name: "Sister Marie Dubois",
      email: "marie.dubois@example.org",
      phone: "+33 6 55 00 23 48",
      country: "France",
      subject: "Prayer request and support",
      message:
        "Dear friends, please accept our prayers and best wishes for your work. We would be happy to share information about your programmes with our parish community.",
      receivedAt: "18 Dec 2026, 07:55",
      status: "archived",
    },
    {
      id: "msg-011",
      name: "Pemba Sherpa",
      email: "pemba.sherpa@example.org",
      phone: "+977 98 4450 3311",
      country: "Nepal",
      subject: "Photographs from the heritage archive",
      message:
        "I have old photographs of monasteries in Solukhumbu that my grandfather took in the 1970s. Would the heritage archive be interested in digital copies?",
      receivedAt: "15 Dec 2026, 18:31",
      status: "archived",
    },
  ];

  const users: AdminUser[] = [
    {
      id: "usr-001",
      name: "Tenzing Dorje Lama",
      email: "tenzing.lama@himalayanbuddhist.org",
      role: "super-admin",
      active: true,
      lastLogin: "29 Dec 2026, 09:12",
    },
    {
      id: "usr-002",
      name: "Anju Lama",
      email: "anju.lama@himalayanbuddhist.org",
      role: "administrator",
      active: true,
      lastLogin: "28 Dec 2026, 16:40",
    },
    {
      id: "usr-003",
      name: "Suman Shrestha",
      email: "suman.shrestha@himalayanbuddhist.org",
      role: "content-manager",
      active: true,
      lastLogin: "29 Dec 2026, 08:05",
    },
    {
      id: "usr-004",
      name: "Dawa Phuti Sherpa",
      email: "dawa.sherpa@himalayanbuddhist.org",
      role: "editor",
      active: true,
      lastLogin: "27 Dec 2026, 11:22",
    },
    {
      id: "usr-005",
      name: "Karma Tsering",
      email: "karma.tsering@himalayanbuddhist.org",
      role: "editor",
      active: false,
      lastLogin: "02 Oct 2026, 14:03",
    },
    {
      id: "usr-006",
      name: "Nabin Thapa",
      email: "nabin.thapa@himalayanbuddhist.org",
      role: "content-manager",
      active: false,
      lastLogin: "14 Sep 2026, 09:47",
    },
  ];

  const activities: ActivityEntry[] = [
    { id: "act-001", type: "auth", action: "Signed in to the administration portal", target: "Admin Portal", userName: "Tenzing Dorje Lama", userRole: "Super Admin", time: "29 Dec 2026, 09:12" },
    { id: "act-002", type: "content", action: "Published article", target: "Winter Relief Reaches Dolakha Highlands", userName: "Suman Shrestha", userRole: "Content Manager", time: "28 Dec 2026, 16:54" },
    { id: "act-003", type: "content", action: "Updated committee member", target: "Ang Dorje Sherpa — President", userName: "Anju Lama", userRole: "Administrator", time: "28 Dec 2026, 15:10" },
    { id: "act-004", type: "admin", action: "Changed role", target: "Dawa Phuti Sherpa: Editor", userName: "Tenzing Dorje Lama", userRole: "Super Admin", time: "27 Dec 2026, 17:32" },
    { id: "act-005", type: "content", action: "Updated gallery image", target: "Boudha Stupa at Dawn", userName: "Dawa Phuti Sherpa", userRole: "Editor", time: "27 Dec 2026, 11:20" },
    { id: "act-006", type: "content", action: "Saved draft", target: "Wisdom of the Buddhist Tradition", userName: "Dawa Phuti Sherpa", userRole: "Editor", time: "26 Dec 2026, 15:44" },
    { id: "act-007", type: "deletion", action: "Deleted message", target: "Spam enquiry from unknown sender", userName: "Tenzing Dorje Lama", userRole: "Super Admin", time: "26 Dec 2026, 10:02" },
    { id: "act-008", type: "auth", action: "Signed in to the administration portal", target: "Admin Portal", userName: "Anju Lama", userRole: "Administrator", time: "26 Dec 2026, 08:58" },
    { id: "act-009", type: "content", action: "Updated page", target: "About Us", userName: "Anju Lama", userRole: "Administrator", time: "24 Dec 2026, 14:26" },
    { id: "act-010", type: "admin", action: "Deactivated administrator account", target: "Nabin Thapa", userName: "Tenzing Dorje Lama", userRole: "Super Admin", time: "23 Dec 2026, 12:15" },
    { id: "act-011", type: "content", action: "Published programme", target: "Heritage Literacy for Novices", userName: "Suman Shrestha", userRole: "Content Manager", time: "22 Dec 2026, 16:05" },
    { id: "act-012", type: "deletion", action: "Deleted draft", target: "Untitled programme draft", userName: "Suman Shrestha", userRole: "Content Manager", time: "22 Dec 2026, 09:40" },
    { id: "act-013", type: "content", action: "Updated page", target: "Buddha Academy", userName: "Anju Lama", userRole: "Administrator", time: "20 Dec 2026, 13:12" },
    { id: "act-014", type: "admin", action: "Updated website settings", target: "SEO title and description", userName: "Tenzing Dorje Lama", userRole: "Super Admin", time: "19 Dec 2026, 11:36" },
    { id: "act-015", type: "auth", action: "Signed in to the administration portal", target: "Admin Portal", userName: "Suman Shrestha", userRole: "Content Manager", time: "19 Dec 2026, 08:47" },
    { id: "act-016", type: "deletion", action: "Deleted gallery image", target: "Event banner — duplicate upload", userName: "Dawa Phuti Sherpa", userRole: "Editor", time: "18 Dec 2026, 15:28" },
    { id: "act-017", type: "auth", action: "Password reset requested", target: "Admin Portal", userName: "Karma Tsering", userRole: "Editor", time: "17 Dec 2026, 10:14" },
    { id: "act-018", type: "admin", action: "Added administrator", target: "Dawa Phuti Sherpa — Editor", userName: "Tenzing Dorje Lama", userRole: "Super Admin", time: "16 Dec 2026, 09:33" },
  ];

  const about: AboutContent = {
    title: "About Us",
    introduction:
      "The All Nepal Himalayan Buddhist Association (ANHBA) is a national Buddhist organization based in Boudha, Kathmandu. Guided by compassion and Buddhist wisdom, the Association serves people throughout Nepal through education, healthcare, heritage preservation and humanitarian action — regardless of religion, caste, ethnicity or location.",
    history:
      "The Association is rooted in Buddhist values and a belief in service without boundaries. Across Nepal, it promotes Himalayan Buddhist heritage and works in education, child welfare, healthcare, and humanitarian development — serving people with dignity, regardless of religion, caste, ethnicity, or location. Verified historical milestones can be added as records are confirmed.",
    vision:
      "To build a compassionate, educated, healthy and culturally enriched society through Buddhist wisdom, education and humanitarian service.",
    mission:
      "To preserve and promote Buddhist philosophy and Himalayan heritage while advancing education, healthcare access and humanitarian support for disadvantaged communities throughout Nepal.",
    guidingPrinciples:
      "The Association is rooted in Buddhist philosophy and compassion, but its humanitarian services are open to all Nepali people regardless of religion, caste, ethnicity, gender or geographical location.",
    objectives: [
      "Preserve and promote Buddhist teachings, philosophy, culture and heritage.",
      "Provide accessible and quality education to children from disadvantaged backgrounds.",
      "Support orphaned and economically vulnerable children.",
      "Establish healthcare programmes in remote Himalayan and rural communities.",
      "Support monasteries, schools and educational institutions.",
      "Promote compassion, peace, equality and social harmony.",
      "Build national and international partnerships for sustainable social development.",
    ],
    updatedAt: "24 Dec 2026",
  };

  const academy: AcademyContent = {
    title: "Buddha Academy",
    subtitle: "Quality education rooted in Buddhist values",
    introductionOne:
      "Buddha Academy is the Association's community school in Boudha, providing free, quality education to children from disadvantaged Himalayan families.",
    introductionTwo:
      "The school combines the national curriculum with Buddhist ethics, Tibetan language and Himalayan cultural studies, so that children grow up rooted in their heritage and ready for the modern world.",
    established: "2015 (2072 BS)",
    location: "Boudha, Kathmandu",
    students: "148",
    grades: "Nursery – Grade 8",
    principal: "Ven. Karma Sonam Lama",
    educationContent:
      "Buddha Academy offers a full national curriculum from nursery to Grade 8, together with daily classes in Buddhist ethics, Tibetan language and Himalayan heritage. Class sizes are kept small so that every child receives personal attention.\n\nStudents receive nutritious meals, school uniforms and learning materials at no cost. Families also receive guidance on children's health and wellbeing through regular parent-teacher meetings.",
    websiteUrl: "https://buddhaacademy.himalayanbuddhist.org",
    photos: [
      img("/images/buddha-academy-school-courtyard.png", "buddha-academy-courtyard.png", "1.8 MB"),
      img("/images/monastery-novices-courtyard.png", "novices-courtyard.png", "1.4 MB"),
      img("/images/community-placeholder.png", "classroom-session.png", "860 KB"),
    ],
    updatedAt: "20 Dec 2026",
  };

  const contact: ContactSettings = {
    organization: "All Nepal Himalayan Buddhist Association",
    address: "Boudha-6, Nayabast, Kathmandu, Nepal",
    phone: "+977 01 5928917",
    email: "contact@himalayanbuddhist.org",
    socials: {
      facebook: "https://www.facebook.com/anhbaofficial",
      instagram: "https://www.instagram.com/anhbaofficial",
      youtube: "https://www.youtube.com/@anhbaofficial",
      linkedin: "https://www.linkedin.com/company/anhba",
    },
    updatedAt: "19 Dec 2026",
  };

  const settings: SiteSettings = {
    siteName: "All Nepal Himalayan Buddhist Association",
    tagline: "Compassion Beyond Boundaries",
    websiteUrl: "https://himalayanbuddhist.org",
    logo: img("/images/dharma-wheel-logo.png", "dharma-wheel-logo.png", "48 KB"),
    contactEmail: "contact@himalayanbuddhist.org",
    contactPhone: "+977 01 5928917",
    seoTitle: "All Nepal Himalayan Buddhist Association",
    seoDescription:
      "Preserving Himalayan Buddhist heritage and serving people throughout Nepal through education, healthcare, and humanitarian initiatives.",
    timezone: "Asia/Kathmandu (UTC+05:45)",
    language: "English",
    maintenanceMode: false,
    updatedAt: "19 Dec 2026",
  };

  return {
    members,
    collections: { work, heritage, impact, news },
    categories: {
      work: [...CONTENT_MODULES.work.demoCategories],
      heritage: [...CONTENT_MODULES.heritage.demoCategories],
      impact: [...CONTENT_MODULES.impact.demoCategories],
      news: [...CONTENT_MODULES.news.demoCategories],
    },
    gallery,
    galleryCategories: ["Monasteries", "Education", "Community", "Heritage", "Events"],
    messages,
    users,
    activities,
    about,
    academy,
    contact,
    settings,
  };
}
