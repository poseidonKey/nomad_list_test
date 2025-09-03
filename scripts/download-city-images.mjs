import fs from "node:fs/promises"
import path from "node:path"

/**
 * Slugify city names to safe filenames (e.g., "México City" -> "mexico-city").
 */
function slugifyCityName(name) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true })
}

async function fileExists(filePath) {
  try {
    await fs.access(filePath)
    return true
  } catch {
    return false
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function main() {
  const projectRoot = process.cwd()
  const citiesJsonPath = path.join(projectRoot, "data", "cities.json")
  const outputDir = path.join(projectRoot, "public", "city")

  const force = process.argv.includes("--force")
  const delayMs = Number(process.env.UNSPLASH_DELAY_MS || 1200)

  const jsonRaw = await fs.readFile(citiesJsonPath, "utf8")
  const data = JSON.parse(jsonRaw)

  if (!data || !Array.isArray(data.cities)) {
    throw new Error("Invalid cities.json: expected object with cities array")
  }

  await ensureDir(outputDir)

  const updatedCities = []

  for (const city of data.cities) {
    const slug = slugifyCityName(city.name)
    const outFile = path.join(outputDir, `${slug}.jpg`)

    const query = encodeURIComponent(`${city.name},city,landmark`)
    // Using Source Unsplash for simple keyword-based photos. It redirects to a concrete image.
    const unsplashUrl = `https://source.unsplash.com/1200x800/?${query}`

    const needDownload = force ? true : !(await fileExists(outFile))

    let downloaded = false
    if (needDownload) {
      process.stdout.write(`Downloading: ${city.name} -> ${outFile}\n`)
      let lastError = null
      const maxRetries = Number(process.env.UNSPLASH_RETRIES || 3)
      for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
          const res = await fetch(unsplashUrl, { redirect: "follow" })
          if (!res.ok) {
            throw new Error(`HTTP ${res.status} ${res.statusText}`)
          }
          const arrayBuffer = await res.arrayBuffer()
          const buffer = Buffer.from(arrayBuffer)
          await fs.writeFile(outFile, buffer)
          lastError = null
          downloaded = true
          break
        } catch (err) {
          lastError = err
          const backoff = delayMs * attempt
          process.stderr.write(
            `Attempt ${attempt}/${maxRetries} failed for ${city.name}: ${err?.message || err}\nRetrying in ${backoff}ms...\n`
          )
          await sleep(backoff)
        }
      }
      if (lastError) {
        process.stderr.write(`Skip ${city.name} after retries: ${lastError?.message || lastError}\n`)
      } else {
        await sleep(delayMs)
      }
    } else {
      process.stdout.write(`Skip (exists): ${outFile}\n`)
      downloaded = true
    }

    // Update image_url to local file path only if file exists or we downloaded
    const existsNow = downloaded ? true : await fileExists(outFile)
    if (existsNow) {
      updatedCities.push({ ...city, image_url: `/city/${slug}.jpg` })
    } else {
      // Keep original image_url on failure
      updatedCities.push({ ...city })
    }
  }

  const updated = { ...data, cities: updatedCities }
  const pretty = JSON.stringify(updated, null, 2) + "\n"
  await fs.writeFile(citiesJsonPath, pretty, "utf8")

  process.stdout.write("Done. cities.json updated and images stored in public/city.\n")
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})


