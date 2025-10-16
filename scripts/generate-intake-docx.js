const fs = require('fs')
const path = require('path')
const { Document, Packer, Paragraph, TextRun, HeadingLevel } = require('docx')

function h1(text) {
  return new Paragraph({ text, heading: HeadingLevel.TITLE })
}
function h2(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_1 })
}
function h3(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_2 })
}
function p(text) {
  return new Paragraph({ children: [new TextRun(text)] })
}
function bullet(text, level = 0) {
  return new Paragraph({ text, bullet: { level } })
}

async function main() {
  const outDir = path.join(__dirname, '..', 'client-intake')
  const outFile = path.join(outDir, 'ClientIntake.docx')
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })

  const doc = new Document({
    sections: [
      {
        children: [
          h1('Client Intake — Sitemap & Requirements'),
          p(`Generated on ${new Date().toLocaleString()}`),
          p('This document consolidates the sitemap anchors and the full client-side requirements to complete content collection and sign-off.'),

          h2('Sitemap'),
          p('Anchors and labels used across the site:'),
          bullet('Home — #home'),
          bullet('About — #about'),
          bullet('Features — #features'),
          bullet('Services — #services'),
          bullet('Space Designer — (recommended id: #space-designer)'),
          bullet('Process — #process'),
          bullet('Gallery — #gallery'),
          bullet('Trusted Brands — (recommended id: #trusted-brands)'),
          bullet('Testimonials — #testimonials'),
          bullet('Contact — #contact'),
          p('Header navigation includes: #home, #about, #services, #gallery, #testimonials, #contact.'),
          p('Note: Add id="space-designer" in SpaceDesigner and id="trusted-brands" in TrustedBrands to enable direct navigation.'),

          h2('Requirements'),

          h3('Brand & Content'),
          bullet('Company overview, tagline, and brand story'),
          bullet('Target audience segments and regions served'),
          bullet('Tone of voice and copy guidelines'),
          bullet('Core value propositions (3–5 concise bullets)'),

          h3('Visual Identity & Assets'),
          bullet('Logo files (SVG, PNG) and usage rules'),
          bullet('Brand colors and typography (font files or licenses)'),
          bullet('Imagery style: do/don’t examples'),
          bullet('Iconography and illustration standards'),

          h3('Navigation & Settings'),
          bullet('Confirm header links and order'),
          bullet('Confirm anchor IDs and in-page navigation behavior'),
          bullet('Sticky header and mobile menu preferences'),

          h3('Home'),
          bullet('Hero headline and subheadline'),
          bullet('Primary/secondary CTAs and destinations'),
          bullet('Hero image/video URL and rights'),
          bullet('Key highlights or feature callouts'),

          h3('About'),
          bullet('Company bio, mission, and vision'),
          bullet('Team photos, names, and roles'),
          bullet('Timeline/milestones and certifications'),

          h3('Features'),
          bullet('Feature list (title + short description)'),
          bullet('Technical specs and differentiators'),
          bullet('Benefits vs outcomes messaging'),

          h3('Services'),
          bullet('Service packages (name, description, price range, duration)'),
          bullet('Inclusions/exclusions and dependencies'),
          bullet('Process summary per service and FAQs'),

          h3('Space Designer'),
          bullet('Allowed room types (home, office, hotel, lounge)'),
          bullet('Budget ranges (basic, premium, luxury, ultra)'),
          bullet('Rules mapping area/budget to suggestion IDs (compact/standard/premium)'),
          bullet('Post-calculation CTA and contact workflow'),

          h3('Process'),
          bullet('Project stages and deliverables per stage'),
          bullet('Timeline ranges and dependencies'),

          h3('Gallery & Case Studies'),
          bullet('Categories (Residential, Corporate, Hospitality)'),
          bullet('Per item: title, description, specs, price_range, duration, rating (1–5), features, image URL'),
          bullet('Permissions/rights for images and client approvals'),

          h3('Trusted Brands'),
          bullet('Client/partner list and logo files'),
          bullet('Permission to display logos and any link targets'),

          h3('Testimonials & Reviews'),
          bullet('Name, role, company, location'),
          bullet('Rating (1–5) and testimonial text'),
          bullet('Image URL, optional video URL, associated project'),

          h3('Contact & Lead Capture'),
          bullet('Address, phone, email, and business hours'),
          bullet('Form fields, validation rules, and opt-in text'),
          bullet('CRM integration (HubSpot/Zoho/etc.) and field mapping'),
          bullet('Auto-responder copy and notification recipients'),

          h3('Integrations & Access'),
          bullet('Google Analytics (GA4 ID) and consent settings'),
          bullet('Meta Pixel ID and event mapping'),
          bullet('SMTP or email service credentials'),
          bullet('Third-party accounts access (CDN, imagery, icons)'),

          h3('Legal & Compliance'),
          bullet('Privacy Policy and Terms of Service'),
          bullet('Cookie consent copy and categories'),
          bullet('Licenses/rights for images, fonts, and videos'),

          h3('SEO & Meta'),
          bullet('Page titles and meta descriptions'),
          bullet('OpenGraph images and social share text'),
          bullet('Top keywords and target regions'),
          bullet('Structured data preferences'),

          h3('Technical & Hosting'),
          bullet('Domain and DNS access/records'),
          bullet('Hosting provider and environment details'),
          bullet('Performance budgets and caching strategy'),
          bullet('Accessibility targets (WCAG 2.1 AA)'),

          h3('Timeline & Acceptance'),
          bullet('Milestones, deadlines, and dependencies'),
          bullet('Acceptance criteria and sign-off checklist'),
          bullet('UAT test cases and reviewers'),
          bullet('Primary stakeholders and contacts'),

          h2('Delivery Notes'),
          bullet('Fill the provided Excel (ClientIntake.xlsx) or CSVs; keep headers unchanged.'),
          bullet('Provide public URLs for images/videos; confirm rights for display.'),
          bullet('Return all materials via a shared folder or email with clear versioning.'),
        ],
      },
    ],
  })

  const buffer = await Packer.toBuffer(doc)
  fs.writeFileSync(outFile, buffer)
  console.log(`Generated: ${outFile}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})