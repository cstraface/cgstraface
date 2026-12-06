import {
  BUDGET_LABELS,
  BUSINESS_MODELS,
  DESCRIPTION_MAX,
  MARKET_SIZES,
  PLATFORMS,
  PRIORITY_DIMS,
  PRIORITY_LEVELS,
  PRODUCT_TYPES,
  ROLES,
  TIMELINES,
} from "@/src/content/intakeOptions";
import { guard, isEmail, linkCount, oneLine, str } from "@/src/server/protect";
import { sendEmail } from "@/src/server/sendEmail";

export const config = { api: { bodyParser: { sizeLimit: "32kb" } } };

const pick = (value, allowed) => (allowed.includes(value) ? value : "");
const pickMany = (values, allowed) =>
  Array.isArray(values) ? values.filter((v) => allowed.includes(v)) : [];

export default async function handler(req, res) {
  if (!(await guard(req, res))) return;
  const b = req.body;

  const f = {
    fullName: oneLine(b.fullName, 100),
    company: oneLine(b.company, 150),
    email: oneLine(b.email, 254),
    role: pick(b.role, ROLES),
    projectName: oneLine(b.projectName, 150),
    summary: oneLine(b.summary, 300),
    description: str(b.description, DESCRIPTION_MAX),
    solution: str(b.solution, 3000),
    targetUsers: oneLine(b.targetUsers, 300),
    marketSize: pick(b.marketSize, MARKET_SIZES),
    businessModel: pick(b.businessModel, BUSINESS_MODELS),
    competitors: oneLine(b.competitors, 300),
    productTypes: pickMany(b.productTypes, PRODUCT_TYPES),
    platforms: pickMany(b.platforms, PLATFORMS),
    budget: BUDGET_LABELS[Number(b.budget)] || "",
    timeline: pick(b.timeline, TIMELINES),
    techStack: oneLine(b.techStack, 300),
    integrations: oneLine(b.integrations, 300),
    referenceUrl: oneLine(b.referenceUrl, 500),
    successMetric: str(b.successMetric, 2000),
    anythingElse: str(b.anythingElse, 3000),
  };
  for (const { key } of PRIORITY_DIMS) f[key] = pick(b[key], PRIORITY_LEVELS);

  const missing =
    !f.fullName ||
    !isEmail(f.email) ||
    !f.projectName ||
    !f.summary ||
    !f.description ||
    !f.targetUsers ||
    f.productTypes.length === 0;
  if (missing) {
    return res.status(400).json({ ok: false, error: "Please fill in all required fields." });
  }

  const freeText = [f.description, f.solution, f.successMetric, f.anythingElse].join("\n");
  if (linkCount(freeText) > 4) return res.status(200).json({ ok: true });

  const or = (v) => v || "N/A";
  const text = `[Project Intake]

ABOUT YOU
Name: ${f.fullName}
Company: ${or(f.company)}
Email: ${f.email}
Role: ${or(f.role)}

PROJECT OVERVIEW
Project Name: ${f.projectName}
One-Line Summary: ${f.summary}

Problem Being Solved:
${f.description}

Solution Idea:
${or(f.solution)}

USERS & MARKET
Target Users: ${f.targetUsers}
Market Size: ${or(f.marketSize)}
Business Model: ${or(f.businessModel)}
Competitors: ${or(f.competitors)}

PRODUCT TYPE & PLATFORM
Building: ${or(f.productTypes.join(", "))}
Platforms: ${or(f.platforms.join(", "))}

PRIORITIES
Launch Speed: ${or(f.priSpeed)}
Design Quality: ${or(f.priDesign)}
Scalability: ${or(f.priScale)}
Security / Compliance: ${or(f.priSecurity)}
Estimated Budget: ${or(f.budget)}
Timeline: ${or(f.timeline)}

ADDITIONAL CONTEXT
Tech Stack: ${or(f.techStack)}
Integrations: ${or(f.integrations)}
Reference URL: ${or(f.referenceUrl)}
Success Metrics: ${or(f.successMetric)}
Other Notes: ${or(f.anythingElse)}
`;

  const sent = await sendEmail({
    subject: `Project brief: ${f.projectName} (${f.fullName})`,
    replyTo: f.email,
    text,
  });

  if (!sent) {
    return res
      .status(502)
      .json({ ok: false, error: "Your brief couldn't be sent. Please try again later." });
  }
  return res.status(200).json({ ok: true });
}
