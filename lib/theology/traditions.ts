// GraceAI Theological Traditions and Denominational Profiles

export type ChristianTradition =
  | 'General Christian'
  | 'Catholic'
  | 'Anglican'
  | 'Baptist'
  | 'Pentecostal / Charismatic'
  | 'Reformed'
  | 'Orthodox'
  | 'Other';

export interface TheologyProfile {
  userId?: string;
  tradition: ChristianTradition;
  secondaryPreferences: string[];
  showDenominationalDifferences: boolean;
  preferredBibleTranslation: string;
  theologicalResponseStyle: 'concise' | 'balanced' | 'scholarly';
  customTraditionNotes?: string;
}

export interface TraditionMetadata {
  id: ChristianTradition;
  name: string;
  tagline: string;
  description: string;
  keyEmphases: string[];
  sacramentalView: string;
  salvationView: string;
  scriptureAuthority: string;
  spiritualGiftsView: string;
  preferredTranslations: string[];
}

export const TRADITIONS_METADATA: Record<ChristianTradition, TraditionMetadata> = {
  'General Christian': {
    id: 'General Christian',
    name: 'General Christian (Mere Christianity)',
    tagline: 'Focused on central biblical truths shared across major orthodox Christian traditions',
    description: 'Emphasizes core historical Christian orthodoxy: the Trinity, the deity and resurrection of Christ, salvation through grace by faith, and the authority of Holy Scripture, while presenting major denominational views fairly on disputed areas.',
    keyEmphases: ['Historic Nicene Orthodoxy', 'The Gospel of Jesus Christ', 'Unity in essentials, charity in non-essentials', 'Practical Christian living'],
    sacramentalView: 'Recognizes Baptism and the Lord\'s Supper as sacred practices instituted by Christ, respecting both symbolic and sacramental understandings.',
    salvationView: 'Salvation is by God\'s grace through faith in Jesus Christ alone.',
    scriptureAuthority: 'Scripture is inspired by God and authoritative for Christian faith and conduct.',
    spiritualGiftsView: 'Respects diverse perspectives on the continuation or cessation of extraordinary sign gifts.',
    preferredTranslations: ['WEB', 'NIV', 'ESV', 'CSB', 'NLT']
  },
  'Catholic': {
    id: 'Catholic',
    name: 'Catholic',
    tagline: 'Grounded in Sacred Scripture, Sacred Tradition, and Church teaching (Magisterium)',
    description: 'Emphasizes the continuous apostolic tradition of the Catholic Church, the seven Sacraments as efficacious channels of grace (especially the Holy Eucharist), and the communion of saints.',
    keyEmphases: ['Sacred Scripture & Sacred Tradition', 'The Seven Sacraments (Real Presence in the Eucharist)', 'Communion of the Saints & Marian devotion', 'Moral theology and works of love and justice', 'Papal and conciliar authority'],
    sacramentalView: 'Seven holy sacraments instituted by Christ that communicate sanctifying grace ex opere operato.',
    salvationView: 'Initiated by grace through baptism, nurtured through faith, charity, and the sacramental life of the Church.',
    scriptureAuthority: 'Scripture interpreted faithfully in harmony with Sacred Tradition and the Magisterium.',
    spiritualGiftsView: 'Recognizes charisms given for the building up of the Church, celebrated in Catholic Charismatic Renewal and contemplative orders.',
    preferredTranslations: ['WEB', 'NABRE', 'RSV-2CE', 'Jerusalem Bible']
  },
  'Anglican': {
    id: 'Anglican',
    name: 'Anglican',
    tagline: 'The three-legged stool of Scripture, Tradition, and Reason',
    description: 'A via media (middle way) combining liturgical richness, historical episcopate, and sacramental life with Reformed evangelical emphasis on Scripture and justification by faith.',
    keyEmphases: ['Scripture, Tradition, and Reason', 'The Book of Common Prayer and liturgical worship', 'Historic Creeds and the Thirty-Nine Articles', 'Parish community and pastoral ministry'],
    sacramentalView: 'Two dominical sacraments (Baptism and Eucharist) and five sacramental rites of the Church.',
    salvationView: 'Justification by grace through faith in Jesus Christ, lived out in holiness and sacramental communion.',
    scriptureAuthority: 'Scripture contains all things necessary for salvation.',
    spiritualGiftsView: 'Open to the Holy Spirit\'s gifts in worship, balance of liturgical order and spiritual renewal.',
    preferredTranslations: ['WEB', 'NRSV', 'ESV', 'KJV']
  },
  'Baptist': {
    id: 'Baptist',
    name: 'Baptist',
    tagline: 'Believer\'s baptism, soul competency, and the supreme authority of the Bible',
    description: 'Emphasizes the supreme and sole authority of the Bible for faith and practice, believer\'s baptism by immersion (credobaptism), regenerate church membership, and religious liberty.',
    keyEmphases: ['Sole authority of Scripture (Sola Scriptura)', 'Believer\'s baptism by immersion', 'Priesthood of all believers and soul competency', 'Local church autonomy and evangelistic mission'],
    sacramentalView: 'Two ordinances (Baptism and the Lord\'s Supper) observed as symbolic acts of obedience, not saving channels of grace.',
    salvationView: 'Personal conversion through repentant faith in Jesus Christ, often emphasizing eternal security of the believer.',
    scriptureAuthority: 'The Bible is the supreme and sufficient rule for faith and practice without error.',
    spiritualGiftsView: 'Typically cessationist or cautious regarding modern sign gifts (tongues, prophecy), focusing on preaching, teaching, and service.',
    preferredTranslations: ['WEB', 'CSB', 'ESV', 'NASB']
  },
  'Pentecostal / Charismatic': {
    id: 'Pentecostal / Charismatic',
    name: 'Pentecostal / Charismatic',
    tagline: 'The ongoing power of the Holy Spirit, spiritual gifts, and divine healing',
    description: 'Emphasizes the experiential work of the Holy Spirit, the baptism in the Holy Spirit as an empowering experience (historically evidenced by speaking in tongues), ongoing spiritual gifts (1 Cor 12-14), and divine healing.',
    keyEmphases: ['Baptism in the Holy Spirit', 'Speaking in tongues & prophetic gifts', 'Divine healing in the Atonement', 'Vibrant expressive worship & evangelistic zeal', 'Expectant prayer for miracles'],
    sacramentalView: 'Ordinances of Water Baptism by immersion and the Lord\'s Supper as sacred memorials and moments of spiritual blessing.',
    salvationView: 'Regeneration by the Holy Spirit through faith in Jesus Christ, accompanied by a holy life.',
    scriptureAuthority: 'The Bible is the inspired, inerrant Word of God and the ultimate test of all spiritual experience and doctrine.',
    spiritualGiftsView: 'All spiritual gifts mentioned in the New Testament are fully active and available for the Church today (continuationism).',
    preferredTranslations: ['WEB', 'NIV', 'NKJV', 'ESV']
  },
  'Reformed': {
    id: 'Reformed',
    name: 'Reformed / Presbyterian',
    tagline: 'The absolute sovereignty of God, covenant theology, and the doctrines of grace',
    description: 'Rooted in the Protestant Reformation (Calvin, Knox, Westminster Standards). Emphasizes the supreme majesty and sovereignty of God in all things, covenant theology, and the Five Solas.',
    keyEmphases: ['God\'s sovereignty in creation and redemption (Doctrines of Grace / TULIP)', 'Covenant Theology (Covenant of Works and Covenant of Grace)', 'Regulative principle of worship', 'Westminster Confession / Heidelberg Catechism'],
    sacramentalView: 'Two sacraments (Baptism and Lord\'s Supper) as signs and seals of the Covenant of Grace; includes covenant infant baptism (paedobaptism).',
    salvationView: 'Monergistic: God unilaterally regenerates the elect by unconditional grace; perseverance of the saints.',
    scriptureAuthority: 'Sola Scriptura: The Bible alone is the infallible rule of faith and life.',
    spiritualGiftsView: 'Predominantly cessationist regarding miraculous sign gifts, holding that apostleship and revelation ceased with the apostolic age.',
    preferredTranslations: ['WEB', 'ESV', 'NASB']
  },
  'Orthodox': {
    id: 'Orthodox',
    name: 'Eastern Orthodox',
    tagline: 'Ancient apostolic faith, Holy Mysteries, and Theosis (union with God)',
    description: 'Preserves the faith and liturgical life of the ancient undivided Church. Emphasizes the Holy Mysteries (Sacraments), the veneration of holy icons, the consensus of the Church Fathers, and the spiritual journey of Theosis (deification/union with God through divine grace).',
    keyEmphases: ['The Seven Ecumenical Councils', 'Theosis (partakers of the divine nature - 2 Peter 1:4)', 'Divine Liturgy and ceaseless prayer (Jesus Prayer)', 'Veneration of icons and Holy Tradition', 'Synergy between divine grace and human will'],
    sacramentalView: 'Holy Mysteries through which divine energy and grace transform the believer and elements.',
    salvationView: 'A lifelong, relational journey of healing and transformation (Theosis) through Christ\'s victory over sin and death.',
    scriptureAuthority: 'Scripture is the apex of Holy Tradition, read within the living mind of the Church.',
    spiritualGiftsView: 'Recognizes the Holy Spirit\'s gifts in the life of ascetic saints, elders, and the liturgical assembly.',
    preferredTranslations: ['WEB', 'OSB (Orthodox Study Bible)', 'NKJV']
  },
  'Other': {
    id: 'Other',
    name: 'Other / Custom Tradition',
    tagline: 'Personalized theological background or independent Christian fellowship',
    description: 'Accommodates specific traditions such as Methodist / Wesleyan (prevenient grace, Christian perfection), Lutheran (Law and Gospel, sacramental union), Anabaptist (peace and discipleship), or non-denominational perspectives.',
    keyEmphases: ['Biblical fidelity', 'Personal spiritual growth', 'Christian love and community'],
    sacramentalView: 'Context-dependent based on the user\'s background.',
    salvationView: 'Salvation by grace through faith in Jesus Christ.',
    scriptureAuthority: 'God\'s inspired Word as the primary guide for faith.',
    spiritualGiftsView: 'Tailored to user preferences.',
    preferredTranslations: ['WEB', 'NIV', 'ESV']
  }
};

export const DEFAULT_THEOLOGY_PROFILE: TheologyProfile = {
  tradition: 'General Christian',
  secondaryPreferences: [],
  showDenominationalDifferences: true,
  preferredBibleTranslation: 'WEB',
  theologicalResponseStyle: 'balanced',
};
