import { PrismaClient, PlatformType, Niche, Country } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { faker } from '@faker-js/faker'

const adapter = new PrismaPg({ 
  connectionString: "postgresql://ramanraj@localhost:5432/postgres?sslmode=disable"
})
const prisma = new PrismaClient({ adapter })
async function main() {
  console.log('⏳ Seeding database with awesome creator data...')

  await prisma.shortlistItem.deleteMany()
  await prisma.shortlist.deleteMany()
  await prisma.creatorPlatform.deleteMany()
  await prisma.creator.deleteMany()
  await prisma.userProfile.deleteMany()
  await prisma.user.deleteMany()

  const TOTAL_CREATORS = 200
  const creatorsData: any[] = []
  const platformsData: any[] = []
  const now = new Date()

  for (let i = 0; i < TOTAL_CREATORS; i++) {
    const creatorId = faker.string.uuid()
    const name = faker.person.fullName()

    const rawHandle = name.toLowerCase().replace(/[^a-z0-9]/g, '') + faker.number.int(99)
    const safeEmail = `${rawHandle}@example.com`

    creatorsData.push({
      id: creatorId,
      name,
      bio: faker.lorem.sentence(),
      avatarUrl: faker.image.avatar(),
      email: safeEmail,
      primaryNiche: faker.helpers.arrayElement(Object.values(Niche)) as Niche,
      country: faker.helpers.arrayElement(Object.values(Country)) as Country,
      createdAt: now,
      updatedAt: now,
    })

    const availablePlatforms = Object.values(PlatformType)
    const shuffledPlatforms = faker.helpers.shuffle([...availablePlatforms])
    const numberOfPlatforms = faker.number.int({ min: 1, max: 3 })
    const selectedPlatforms = shuffledPlatforms.slice(0, numberOfPlatforms)

    selectedPlatforms.forEach((platform) => {
      platformsData.push({
        id: faker.string.uuid(),
        creatorId,
        platformType: platform as PlatformType,
        handle: `@${rawHandle}`,
        profileUrl: `https://${platform.toLowerCase()}.com/${rawHandle}`,
        followerCount: faker.number.int({ min: 5000, max: 2000000 }),
        engagementRate: parseFloat(faker.number.float({ min: 1.2, max: 8.5 }).toFixed(2)),
        sampleContent: [
          faker.internet.url(),
          faker.internet.url(),
        ],
      })
    })
  }

  console.log(`📦 Inserting ${creatorsData.length} creators...`)
  await prisma.creator.createMany({ data: creatorsData })

  console.log(`📦 Inserting ${platformsData.length} platform metrics...`)
  await prisma.creatorPlatform.createMany({ data: platformsData })

  console.log('✅ Seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error while seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })