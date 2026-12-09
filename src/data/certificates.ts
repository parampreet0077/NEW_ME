import { CertificateItem } from '@/types/certificates';

/**
 * Authentic Certificates & Credentials Registry
 *
 * Contains verified certificate entries and curriculum reference assets in exact sequential order:
 * 01 — MongoDB (Coursera · MongoDB Inc.)
 * 02 — Python (Coursera · Meta)
 * 03 — DCSC Cybersecurity — Intermediate Level (TDO Tech Education Pvt. Ltd.)
 * 04 — C++ (IIT Bombay / Spoken Tutorial & EduPyramids)
 * 05 — Full Stack Development Internship (Thiranex)
 * 06 — Cybersecurity Internship (Thiranex)
 *
 * NOTE: For MongoDB and Python, official certificates are pending; curriculum reference assets
 * are utilized with zero fabricated credentials or fake document generation.
 */
export const certificatesData: readonly CertificateItem[] = [
  {
    id: 'mongodb',
    slug: 'mongodb',
    number: '01',
    title: 'Introduction to MongoDB',
    subtitle: 'Database Architecture & CRUD Operations',
    issuer: 'MongoDB Inc.',
    organization: 'Coursera / MongoDB Inc.',
    image: '/certificates/mongodb.jpg',
    assetType: 'course-reference',
    theme: 'mongodb',
    certificateStatus: 'Official certificate document pending release',
    shortDescription:
      'Foundational database architecture, document data modeling, and CRUD query operations in MongoDB.',
    aboutDescription:
      'An in-depth introduction to non-relational database design and document querying provided by MongoDB Inc. on Coursera. Covers schema construction, collection architecture, and query optimization.',
    detailedDescription:
      'This course covers foundational non-relational database concepts, collection architectures, and hands-on document manipulation in MongoDB. Emphasis is placed on query operators, filtering, sorting, limits, projections, document count metrics, and aggregation pipelines to maximize query performance.',
    learningPoints: [
      'Document data modeling with BSON and collections',
      'CRUD operations: inserting, finding, updating, and deleting documents',
      'Query result modification using sorts, limits, projections, and counts',
      'Aggregation pipelines and query performance optimization',
    ],
    officialNote:
      'Course curriculum reference asset. Official certificate document pending release.',
  },
  {
    id: 'python',
    slug: 'python',
    number: '02',
    title: 'Python',
    subtitle: 'Programming in Python — Foundations & Data Structures',
    issuer: 'Python Programming',
    organization: 'Coursera',
    image: '/certificates/python-course-reference.svg',
    assetType: 'course-reference',
    theme: 'python',
    certificateStatus: 'Official certificate document pending release',
    shortDescription:
      'Comprehensive study of Python syntax, data structures, and procedural programming paradigms.',
    aboutDescription:
      'Foundational programming curriculum completed on Coursera, providing hands-on proficiency in writing clean, modular Python scripts, managing structured data, and implementing core algorithmic routines.',
    detailedDescription:
      'The curriculum explores essential Python programming methodologies, foundational syntax rules, control structures, and variable scopes. It develops practical competency in handling in-built data structures including lists, dictionaries, tuples, and sets, alongside modular function definitions and error handling.',
    learningPoints: [
      'Core Python syntax, variable scopes, and logical control flow',
      'In-built data structures: lists, tuples, dictionaries, and sets',
      'Modular functions, scope management, and exception handling',
      'File I/O operations and foundational algorithm design',
    ],
    officialNote:
      'Course curriculum reference asset. Official certificate document pending release.',
  },
  {
    id: 'dcsc-cybersecurity',
    slug: 'dcsc-cybersecurity',
    number: '03',
    title: 'DCSC Cybersecurity — Intermediate Level',
    subtitle: 'Drop Certified Security Course — Web Application Penetration Testing',
    issuer: 'TDO Tech Education Pvt. Ltd.',
    organization: 'TDO Tech Education Pvt. Ltd.',
    image: '/certificates/dcsc-cybersecurity.jpg',
    assetType: 'official-certificate',
    theme: 'dcsc',
    certificateStatus: 'Verified Certificate of Completion',
    shortDescription:
      'Practical training and evaluation in web application penetration testing, vulnerability assessment, and offensive security methodologies.',
    aboutDescription:
      'The Drop Certified Security Course (DCSC) by TDO Tech Education Pvt. Ltd. certifies demonstrated technical competence in web application penetration testing, vulnerability discovery, and offensive security analysis.',
    detailedDescription:
      'Covers offensive security paradigms and hands-on vulnerability assessments for web applications. The program verifies practical competency in penetration testing techniques, identification of OWASP Top 10 vulnerabilities, automated scanning, parameter tampering, and defense remediation.',
    learningPoints: [
      'Web application attack vectors and OWASP Top 10 vulnerabilities',
      'Hands-on penetration testing methodologies using security tooling',
      'Network vulnerability assessment, port scanning, and traffic analysis',
      'Defensive countermeasures and secure remediation practices',
    ],
    verifiedDetails: {
      issueDate: '13-08-2026',
      credentialId: 'DCSC-PSRS0326',
    },
  },
  {
    id: 'cpp-iit-bombay',
    slug: 'cpp-iit-bombay',
    number: '04',
    title: 'C++',
    subtitle: 'Certificate for the Completion of Cpp Training',
    issuer: 'IIT Bombay',
    organization: 'IIT Bombay',
    image: '/certificates/cpp-iit-bombay.jpg',
    assetType: 'official-certificate',
    theme: 'cpp-iit',
    certificateStatus: 'Verified Certificate for Completion of Cpp Training',
    shortDescription:
      'Comprehensive C++ programming curriculum and assessment completed under the Spoken Tutorial Project developed at IIT Bombay.',
    aboutDescription:
      'Completed Cpp training with course material provided by EduPyramids, SINE, IIT Bombay and invigilated at Jaipur National University. Training validated through remote examination administered from IIT Bombay.',
    detailedDescription:
      'Rigorous training in modern C++ and object-oriented programming principles. The course curriculum validated core competencies in class architectures, inheritance, operator overloading, polymorphism, memory management, and Standard Template Library (STL) algorithms.',
    learningPoints: [
      'Object-oriented programming (OOP) paradigms in C++',
      'Classes, inheritance, polymorphism, and memory management',
      'Standard Template Library (STL) vectors, maps, and algorithms',
      'Pointer arithmetic, reference variables, and compilation pipelines',
    ],
    verifiedDetails: {
      issueDate: '19 November 2025',
      score: '70.00%',
      credits: '2 Credits',
      credentialId: '4565992P31',
    },
  },
  {
    id: 'thiranex-full-stack-internship',
    slug: 'thiranex-full-stack-internship',
    number: '05',
    title: 'Full Stack Development Internship',
    subtitle: 'Certificate of Achievement — Full Stack Development',
    issuer: 'Thiranex',
    organization: 'Thiranex',
    image: '/certificates/thiranex-full-stack-internship.jpg',
    assetType: 'official-certificate',
    theme: 'thiranex-fullstack',
    certificateStatus: 'Verified Certificate of Achievement',
    shortDescription:
      'Professional internship in full-stack web engineering, API architecture, and component development.',
    aboutDescription:
      'Completed a certified internship in Full Stack Development from 14 Sept 2026 to 13 Oct 2026 administered by Thiranex EduTech LLP.',
    detailedDescription:
      'Detailed internship technical responsibilities, stack milestones, and project contributions will be added soon.',
    learningPoints: [
      'Full-stack web application architecture and component lifecycles',
      'REST API design, backend routing, and database schema integration',
      'Modern frontend frameworks and state management patterns',
      'Collaborative version control, deployment, and performance tuning',
    ],
    verifiedDetails: {
      duration: '14 Sept 2026 to 13 Oct 2026',
      credentialId: 'THX-SEP1526-008',
    },
  },
  {
    id: 'thiranex-cyber-internship',
    slug: 'thiranex-cyber-internship',
    number: '06',
    title: 'Cybersecurity Internship',
    subtitle: 'Certificate of Achievement — Cyber Security',
    issuer: 'Thiranex',
    organization: 'Thiranex',
    image: '/certificates/thiranex-cyber-internship.jpg',
    assetType: 'official-certificate',
    theme: 'thiranex-cyber',
    certificateStatus: 'Verified Certificate of Achievement',
    shortDescription:
      'Applied internship in cybersecurity analysis, defensive auditing, and vulnerability assessment.',
    aboutDescription:
      'Completed a certified internship in Cyber Security from 03 Jul 2026 to 02 Aug 2026 administered by Thiranex EduTech LLP.',
    detailedDescription:
      'Detailed internship technical responsibilities, auditing engagements, and security deliverables will be added soon.',
    learningPoints: [
      'Practical threat identification and vulnerability assessment protocols',
      'Network traffic inspection and packet analysis methodologies',
      'System auditing, authentication mechanisms, and privilege boundaries',
      'Security incident response frameworks and remediation reporting',
    ],
    verifiedDetails: {
      duration: '03 Jul 2026 to 02 Aug 2026',
      credentialId: 'THX-JUL0326-123',
    },
  },
];
