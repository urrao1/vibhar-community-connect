export const address =
  "105 Padmavati Building, Road No. 5, Jubilee Hills, Rangareddy District, Hyderabad, Telangana 500033";
export const services = [
  {
    icon: "art",
    number: "01",
    title: "Art that starts a conversation",
    description:
      "Illustrations, posters, and creative campaigns that make important messages easy to understand.",
    tag: "ART & DESIGN",
    color: "peach",
  },
  {
    icon: "audio",
    number: "02",
    title: "Voices that reach further",
    description:
      "Audio stories and awareness messages that bring health, safety, and education closer to everyday life.",
    tag: "AUDIO & STORYTELLING",
    color: "lavender",
  },
  {
    icon: "video",
    number: "03",
    title: "Stories that inspire action",
    description:
      "Thoughtful videos and social content that turn information into understanding, and understanding into action.",
    tag: "VIDEO & DIGITAL MEDIA",
    color: "sage",
  },
] as const;
export const alerts = [
  {
    label: "HEALTH AWARENESS",
    title: "Nipah: know the basics",
    text: "Learn how Nipah spreads, recognize symptoms, and follow advice from qualified health authorities.",
    source: "WHO · Nipah virus",
    url: "https://www.who.int/news-room/fact-sheets/detail/nipah-virus",
    tone: "peach",
  },
  {
    label: "PREVENTION FIRST",
    title: "Small steps against dengue",
    text: "Reduce standing water and protect against mosquito bites. Seek care promptly for warning signs.",
    source: "WHO · Dengue guidance",
    url: "https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue",
    tone: "sage",
  },
  {
    label: "STAY INFORMED",
    title: "Reliable information matters",
    text: "Check the source before sharing a health message. Official guidance helps keep our communities informed.",
    source: "WHO · Health information",
    url: "https://www.who.int/",
    tone: "lavender",
  },
] as const;
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Vibhar Group` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Vibhar Group` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
