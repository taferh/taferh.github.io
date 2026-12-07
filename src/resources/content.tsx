import type React from "react";
import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Hakim",
  lastName: "Tafer",
  name: "Hakim Tafer",
  role: "Principal Consultant, Semantic Partners",
  avatar: "/images/avatar.png",
  email: "htafer@gmail.com",
  location: "Europe/Vienna", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "German", "French", "Spanish", "Italian", "Arabic"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/taferh",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/hakim-tafer",
  },
  {
    name: "Semantic Scholar",
    icon: "semanticscholar",
    link: "https://www.semanticscholar.org/author/Hakim-Tafer/48929825",
  },
];

const home: Home = {
  path: "/",
  image: "/og/home.png", // made at build time by src/app/og/[image]/route.tsx
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `${person.name}, ${person.role}. New technology, taken all the way to production.`,
  headline: <>New technology, taken all the way to production</>,
  featured: {
    display: false, // was a link to a removed template project; point it at a real post later
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Once UI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
      I'm Hakim, principal consultant at Semantic Partners. My field has changed every few years:
      RNA biology, medical devices, the semantic web, language models. Each time I learned the new
      tools, combined them with what I knew, and delivered work that runs.
    </>
  ),
};

// Home page: the proof, most recent first. Each line names something that was
// delivered and that a visitor can check. Clients stay unnamed.
export interface Company {
  name: string;
  url: string;
}

export interface ProofItem {
  /** What was delivered. */
  lead: string;
  /** Its own page on this site, once there is one (e.g. "/work/translation"). */
  href?: string;
  /** Where it was delivered; linked to the company's website. */
  company?: Company;
  /** One sentence of evidence, shown after the lead. */
  detail?: React.ReactNode;
}

const companies = {
  semanticPartners: { name: "Semantic Partners", url: "https://www.semanticpartners.com" },
  brz: { name: "BRZ", url: "https://www.brz.gv.at" },
  semanticWebCompany: { name: "Semantic Web Company", url: "https://semantic-web.com" },
} satisfies Record<string, Company>;

const proof: ProofItem[] = [
  {
    lead: "A scientific assistant for a pharma client",
    company: companies.semanticPartners,
    detail: (
      <>
        Built in about four months. Its answers come from publications, patents and biological
        databases, can be traced to their sources, and it runs in production.
      </>
    ),
  },
  {
    lead: "A knowledge graph for fraud detection",
    company: companies.brz,
  },
  {
    lead: "A high-volume translation system for the same fraud-detection work",
    company: companies.brz,
    detail: (
      <>
        20,000 documents a day in more than 400 languages, with the layout kept, on premises and on
        open-source models only.
      </>
    ),
  },
  {
    lead: "Several projects taken from pre-sales to production",
    company: companies.semanticWebCompany,
  },
  {
    lead: "69 papers, 11,700+ citations",
    detail: (
      <>
        On <a href="https://www.semanticscholar.org/author/Hakim-Tafer/48929825">Semantic Scholar</a>,
        including <a href="https://doi.org/10.1093/bioinformatics/btn193">RNAplex</a>, my tool for
        predicting RNA–RNA interactions, and{" "}
        <a href="https://doi.org/10.1186/1748-7188-6-26">ViennaRNA Package 2.0</a>.
      </>
    ),
  },
];

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role}, based in Vienna`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false, // the link was the cal.com placeholder; switch on with your own booking link
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I am a principal consultant at Semantic Partners. I help pharma companies and public
        bodies build AI assistants on knowledge graphs, so that each answer can be traced to its
        source and gives the same result when asked again.
        <br /><br />
        Before this, I led technical work at BRZ, the Austrian federal computing centre: an on-premises
        translation service, retrieval-augmented assistants for federal ministries, and a knowledge graph
        for fraud detection. From 2019 to 2023 I built knowledge graphs for medicine and biopharma at
        Semantic Web Company.
        <br /><br />
        I started as a scientist: a physics diploma at ETH Zurich, a PhD on RNA–RNA interactions,
        and more than ten years of bioinformatics research. I still work that way. I measure first, and I write
        down how, so that someone else can check it and confidently reuse it.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Semantic Partners",
        timeframe: "2026 - Present",
        role: "Principal Consultant",
        achievements: [
          <>
            Help pharma and life-science companies build AI assistants on knowledge graphs, with
            answers traced to their sources and repeatable from one run to the next.
          </>,
        ],
        images: [],
      },
      {
        company: "BRZ",
        timeframe: "2023 - 2025",
        role: "Senior AI, Data and Knowledge Engineer",
        achievements: [
          <>Delivered a fraud-detection platform built on knowledge graphs and language models.</>,
          <>Built an on-premises, high-throughput translation service that keeps the document layout.</>,
          <>Designed a secure on-premises stack for retrieval-augmented assistants (OpenShift AI, pgvector, LiteLLM), with full audit trails.</>,
          <>Started the BRZ Summer School and mentored 20 early-career data scientists.</>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          // {
          //   src: "/images/projects/project-01/cover-01.jpg",
          //   alt: "Once UI Project",
          //   width: 16,
          //   height: 9,
          // },
        ],
      },
      {
        company: "Semantic Web Company / GraphWise",
        timeframe: "2019 - 2023",
        role: "Senior Data and Knowledge Engineer",
        achievements: [
          <>Delivered more than 15 knowledge graph projects in medicine, biopharma and international organisations.</>,
          <>Designed knowledge graphs that join heterogeneous sources with RDF, SPARQL and ontology engineering.</>,
          <>Built recommendation systems that combine knowledge graphs and machine learning for pharmaceutical decisions.</>,
          <>Led research on entity resolution, token matching and semantic similarity.</>,
        ],
        images: [],
      },
      {
        company: "Metacure",
        timeframe: "2015 - 2019",
        role: "Field Clinical Engineer / Analyst",
        achievements: [
          <>Analysed clinical patient data with MATLAB, R and SQL.</>,
          <>Brought device data into analysis pipelines for monitoring, to GCP (Good Clinical Practice) standards.</>,
        ],
        images: [],
      },
      {
        company: "University of Natural Resources and Life Sciences (BOKU)",
        timeframe: "2014 - 2019",
        role: "Senior Bioinformatician",
        achievements: [
          <>Built machine-learning pipelines that join genomics, transcriptomics and proteomics data on HPC clusters (SLURM).</>,
          <>Made the group's analyses reproducible with Snakemake and Nextflow workflows, used by more than 30 scientists.</>,
          <>Built a Django and D3.js platform to explore omics data.</>,
          <>Added automatic quality control to the sequencing pipelines.</>,
        ],
        images: [],
      },
      {
        company: "MFPL & University of Leipzig",
        timeframe: "2009 - 2014",
        role: "Researcher",
        achievements: [
          <>Developed algorithms to predict RNA–RNA interactions, with dynamic programming and hidden Markov models (C, Perl).</>,
          <>Built SVM classifiers to annotate the function of non-coding RNAs.</>,
          <>Analysed sequencing experiments on RNA regulation.</>,
        ],
        images: [],
      },
      
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "University of Vienna, Leipzig, Copenhagen",
        description: (
          <>
            PhD in Physics/Bioinformatics (2005 – 2011)
            <br />
            Multi-institutional doctoral program (Prof. Hofacker, Prof. Stadler, Prof. Gorodkin)
            <br />
            Thesis: "Probabilistic models for RNA-RNA interactions and structure prediction"
            <br />
            Honors: Distinction
          </>
        ),
      },
      {
        name: "ETH Zurich, Switzerland",
        description: (
          <>
            Diploma in Physics (1995 – 2001)
            <br />
            Specializations: Biophysics (Prof. Dr. Wüthrich, Nobel Laureate) and Computational Physics (Prof. Troyer)
            <br />
            Thesis: "Protein structure analysis using NMR spectroscopy"
          </>
        ),
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "What I work with",
    skills: [
      {
        title: "Knowledge graphs",
        description: <>RDF, SPARQL, OWL and SHACL; ontology engineering; entity resolution; property graphs (Neo4j, JanusGraph); FAIR data.</>,
        tags: [],
        images: [],
      },
      {
        title: "Language models and retrieval",
        description: <>Retrieval-augmented generation, agents with tool use, model serving (vLLM, TGIS), fine-tuning (Axolotl, LoRA), evaluation, observability (Langfuse).</>,
        tags: [],
        images: [],
      },
      {
        title: "Platforms",
        description: <>On-premises deployment on OpenShift and Kubernetes; Python and FastAPI services; CI/CD; Prometheus, Grafana and Splunk.</>,
        tags: [],
        images: [],
      },
      {
        title: "Science",
        description: <>RNA structure and interaction prediction, sequencing data analysis, statistics, reproducible workflows (Snakemake, Nextflow), HPC.</>,
        tags: [],
        images: [],
      },
      {
        title: "Working with clients",
        description: <>Workshops with stakeholders, technical leadership of small teams, proposals, technical writing, mentoring.</>,
        tags: [],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing",
  description: `Notes by ${person.name} on knowledge graphs, language models, and how to measure them`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Selected projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [],
};

export { person, social, newsletter, home, proof, about, blog, work, gallery };
