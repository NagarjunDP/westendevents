import csv
import json

merges = []
noindex = []
keep = []

with open('/Users/nagarjundp/westendevents/seo/page-triage.csv', mode='r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for r in reader:
        slug = r['slug'].strip()
        dec = r['decision'].strip()
        if dec == 'MERGE':
            target = r['merge_target'].strip().strip('/')
            merges.append({'source': f'/{slug}', 'destination': f'/{target}', 'permanent': True})
        elif dec == 'NOINDEX':
            noindex.append(slug)
        else:
            keep.append(slug)

# Add /about-us redirect
merges.insert(0, {'source': '/about-us', 'destination': '/about', 'permanent': True})

merges_json = json.dumps(merges, indent=2)
noindex_json = json.dumps(noindex, indent=2)
keep_json = json.dumps(keep, indent=2)

code = f"""// Generated from seo/page-triage.csv for Phase 1 Consolidation
export interface SEORedirect {{
  source: string;
  destination: string;
  permanent: boolean;
}}

export const seoRedirects: SEORedirect[] = {merges_json};

export const noindexSlugs = new Set<string>({noindex_json});

export const indexableSlugs = new Set<string>({keep_json});
"""

with open('/Users/nagarjundp/westendevents/src/data/seo/triage-decisions.ts', 'w', encoding='utf-8') as f:
    f.write(code)

print(f"Generated triage-decisions.ts successfully with {len(merges)} redirects, {len(noindex)} noindexed, {len(keep)} indexable.")
