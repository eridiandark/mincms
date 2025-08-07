const { PrismaClient } = require("@prisma/client")
const { hash } = require("bcryptjs")

const prisma = new PrismaClient()

async function main() {
  const email = "eridiandark@gmail.com"
  const password = "ilovetea777"
  const name = "Eridian"

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    console.log("Адмін вже існує:", email)
    return
  }

  const hashedPassword = await hash(password, 10)

  const user = await prisma.user.create({
    data: {
      email,
      name,
      password: hashedPassword,
      role: "admin",
    },
  })

  console.log("Створено адміністратора:", user)
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
