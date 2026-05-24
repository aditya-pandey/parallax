import { generateDailyEdition }
from "@/lib/generateDailyEdition"

async function main() {
  const edition =
    await generateDailyEdition()

  console.log(
    JSON.stringify(
      edition,
      null,
      2
    )
  )
}

main()