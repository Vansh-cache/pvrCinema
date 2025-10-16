const fs = require('fs')
const path = require('path')
const ExcelJS = require('exceljs')

async function main() {
  const outDir = path.join(__dirname, '..', 'client-intake')
  const outFile = path.join(outDir, 'ClientIntake.xlsx')

  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })

  const workbook = new ExcelJS.Workbook()
  workbook.creator = 'Project Intake Generator'
  workbook.created = new Date()

  // Helpers
  const setHeader = (ws, columns) => {
    ws.columns = columns.map((h) => ({ header: h, key: h, width: Math.max(12, h.length + 4) }))
    const header = ws.getRow(1)
    header.font = { bold: true }
    ws.views = [{ state: 'frozen', ySplit: 1 }]
    ws.autoFilter = `${ws.getColumn(1).letter}1:${ws.getColumn(ws.columnCount).letter}1`
  }

  const applyListValidation = (ws, colIndex, startRow, endRow, list) => {
    const formula = `"${list.join(',')}"`
    for (let r = startRow; r <= endRow; r++) {
      ws.getCell(r, colIndex).dataValidation = {
        type: 'list',
        allowBlank: true,
        formulae: [formula],
        showErrorMessage: true,
        error: 'Please select a value from the list.'
      }
    }
  }

  const applyWholeNumberBetween = (ws, colIndex, startRow, endRow, min, max) => {
    for (let r = startRow; r <= endRow; r++) {
      ws.getCell(r, colIndex).dataValidation = {
        type: 'whole',
        operator: 'between',
        formulae: [String(min), String(max)],
        allowBlank: true,
        showErrorMessage: true,
        error: `Enter a whole number between ${min} and ${max}.`
      }
    }
  }

  const applyWholeNumberMin = (ws, colIndex, startRow, endRow, min) => {
    for (let r = startRow; r <= endRow; r++) {
      ws.getCell(r, colIndex).dataValidation = {
        type: 'whole',
        operator: 'greaterThanOrEqual',
        formulae: [String(min)],
        allowBlank: true,
        showErrorMessage: true,
        error: `Enter a whole number ≥ ${min}.`
      }
    }
  }

  const MAX_ROWS = 1000

  // Gallery
  const gallery = workbook.addWorksheet('Gallery')
  setHeader(gallery, ['category','title','description','specs','price_range','duration','rating','features','image_url'])
  applyListValidation(gallery, 1, 2, MAX_ROWS, ['Residential','Corporate','Hospitality'])
  applyWholeNumberBetween(gallery, 7, 2, MAX_ROWS, 1, 5)

  // Testimonials
  const testimonials = workbook.addWorksheet('Testimonials')
  setHeader(testimonials, ['name','role','company','location','rating','text','image_url','video_url','project'])
  applyWholeNumberBetween(testimonials, 5, 2, MAX_ROWS, 1, 5)

  // Trusted Brands
  const brands = workbook.addWorksheet('Trusted Brands')
  setHeader(brands, ['name','logo_url'])

  // Space Designer Mappings
  const sdm = workbook.addWorksheet('Space Designer')
  setHeader(sdm, ['area_min_sqft','area_max_sqft','room_type','budget_tier','suggestion_id','title','description','features','screen_size','seating_capacity','estimated_cost','layout','image_url','suitability'])
  applyWholeNumberMin(sdm, 1, 2, MAX_ROWS, 0)
  applyWholeNumberMin(sdm, 2, 2, MAX_ROWS, 0)
  applyListValidation(sdm, 3, 2, MAX_ROWS, ['home','office','hotel','lounge'])
  applyListValidation(sdm, 4, 2, MAX_ROWS, ['basic','premium','luxury','ultra'])
  applyListValidation(sdm, 5, 2, MAX_ROWS, ['compact','standard','premium'])
  applyWholeNumberBetween(sdm, 14, 2, MAX_ROWS, 0, 100)

  // Sitemap (reference sheet)
  const sitemap = workbook.addWorksheet('Sitemap')
  setHeader(sitemap, ['label','anchor_id','notes'])
  const sitemapRows = [
    ['Home', '#home', 'Header nav'],
    ['About', '#about', 'Header nav'],
    ['Features', '#features', ''],
    ['Services', '#services', 'Header nav'],
    ['Space Designer', '#space-designer', 'Add id to component'],
    ['Process', '#process', ''],
    ['Gallery', '#gallery', 'Header nav'],
    ['Trusted Brands', '#trusted-brands', 'Add id to component'],
    ['Testimonials', '#testimonials', 'Header nav'],
    ['Contact', '#contact', 'Header nav']
  ]
  sitemap.addRows(sitemapRows)

  // Write file
  await workbook.xlsx.writeFile(outFile)
  console.log(`Generated: ${outFile}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})