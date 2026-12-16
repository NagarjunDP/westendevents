import { allSEOPages } from "../src/data/seo-pages";

function extractText(page: any): string {
  const searchIntent = page.searchIntentSummary ?? "";
  let fullText = `${page.h1} ${page.heroBadge ?? ""} ${page.heroIntro ?? ""} ${page.localSummary ?? ""} ${searchIntent} ${page.timelineTitle ?? ""} `;

  if (page.distanceInfo) {
    fullText += `${page.distanceInfo.fromMumbai ?? ""} ${page.distanceInfo.fromPune ?? ""} ${page.distanceInfo.nearestTransit ?? ""} `;
  }

  (page.quickMetrics ?? []).forEach((m: any) => {
    fullText += `${m.label} ${m.value} `;
  });
  (page.empanelledVenues ?? []).forEach((v: any) => {
    fullText += `${v.name} ${v.type} ${v.highlight} ${v.guestCapacity} `;
  });
  (page.serviceFeatures ?? []).forEach((s: any) => {
    fullText += `${s.title} ${s.description} `;
  });
  (page.serviceBreakdown ?? []).forEach((s: any) => {
    fullText += `${s.title} ${s.description} `;
  });
  (page.pricingSignal?.packages ?? []).forEach((p: any) => {
    fullText += `${p.tierName} ${p.startingPrice} ${p.bestFor} ${(p.inclusions ?? []).join(" ")} `;
  });
  (page.pricingPackages ?? []).forEach((p: any) => {
    fullText += `${p.name} ${p.startingPrice} ${p.guestCount} ${(p.deliverables ?? []).join(" ")} `;
  });
  (page.timeline ?? []).forEach((t: any) => {
    fullText += `${t.step} ${t.phase} ${t.duration} ${t.description} `;
  });
  (page.whyChooseUs ?? []).forEach((w: any) => {
    fullText += `${w.title} ${w.description} `;
  });
  (page.faqs ?? []).forEach((f: any) => {
    fullText += `${f.question} ${f.answer ?? ""} ${f.directAnswer ?? ""} ${f.detailedAnswer ?? ""} `;
  });
  if (page.caseStudy) {
    fullText += `${page.caseStudy.headline ?? ""} ${page.caseStudy.story ?? ""} `;
    if (typeof page.caseStudy.testimonial === "object" && page.caseStudy.testimonial) {
      fullText += `${page.caseStudy.testimonial.quote ?? ""} ${page.caseStudy.testimonial.clientName ?? ""} `;
    } else if (typeof page.caseStudy.testimonial === "string") {
      fullText += `${page.caseStudy.testimonial} `;
    }
  }
  return fullText.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function getShingles(text: string, k: number = 3): Set<string> {
  const words = text.split(" ").filter(w => w.length > 2);
  const shingles = new Set<string>();
  for (let i = 0; i <= words.length - k; i++) {
    shingles.add(words.slice(i, i + k).join(" "));
  }
  return shingles;
}

function jaccardSimilarity(setA: Set<string>, setB: Set<string>): number {
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersectionSize = 0;
  const [smaller, larger] = setA.size < setB.size ? [setA, setB] : [setB, setA];
  for (const item of smaller) {
    if (larger.has(item)) {
      intersectionSize++;
    }
  }
  const unionSize = setA.size + setB.size - intersectionSize;
  return unionSize === 0 ? 0 : intersectionSize / unionSize;
}

console.log("=========================================");
console.log("WESTEND EVENTS — CONTENT SIMILARITY AUDIT");
console.log("3-Shingle Jaccard Similarity Analysis");
console.log("=========================================\n");

const pageData = allSEOPages.map((p) => {
  const text = extractText(p);
  const shingles = getShingles(text, 3);
  return { slug: p.slug, shingles, wordCount: text.split(" ").length };
});

console.log(`Parsed ${pageData.length} pages. Comparing ${pageData.length * (pageData.length - 1) / 2} pairs...\n`);

interface PairSimilarity {
  slugA: string;
  slugB: string;
  similarity: number;
}

const highSimilarityPairs: PairSimilarity[] = [];

for (let i = 0; i < pageData.length; i++) {
  for (let j = i + 1; j < pageData.length; j++) {
    const sim = jaccardSimilarity(pageData[i].shingles, pageData[j].shingles);
    if (sim >= 0.6) {
      highSimilarityPairs.push({
        slugA: pageData[i].slug,
        slugB: pageData[j].slug,
        similarity: sim,
      });
    }
  }
}

highSimilarityPairs.sort((a, b) => b.similarity - a.similarity);

console.log(`--- SIMILARITY RESULTS ---`);
console.log(`Total Pairs Evaluated: ${pageData.length * (pageData.length - 1) / 2}`);
console.log(`Pairs with Similarity >= 60%: ${highSimilarityPairs.length}\n`);

if (highSimilarityPairs.length > 0) {
  console.log(`⚠️ TOP HIGH SIMILARITY PAIRS (>= 60%):`);
  highSimilarityPairs.slice(0, 30).forEach((pair, idx) => {
    console.log(`  ${idx + 1}. [${(pair.similarity * 100).toFixed(1)}%] ${pair.slugA} <===> ${pair.slugB}`);
  });
  if (highSimilarityPairs.length > 30) {
    console.log(`  ... and ${highSimilarityPairs.length - 30} more pairs >= 60%`);
  }
} else {
  console.log(`✅ No pairs have >= 60% 3-shingle similarity!`);
}

// Write results to JSON / summary for reporting
import * as fs from "fs";
const reportPath = "/Users/nagarjundp/westendevents/seo/similarity-report.json";
fs.writeFileSync(reportPath, JSON.stringify({
  totalChecked: pageData.length,
  pairsCount: pageData.length * (pageData.length - 1) / 2,
  highSimilarityCount: highSimilarityPairs.length,
  topPairs: highSimilarityPairs.slice(0, 100)
}, null, 2));

console.log(`\nDetailed report written to ${reportPath}`);
