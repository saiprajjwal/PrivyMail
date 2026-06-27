const firstNames = [
  'alex', 'emma', 'nathan', 'olivia', 'liam', 'sophia', 'noah', 'ava',
  'ethan', 'isabella', 'mason', 'mia', 'logan', 'charlotte', 'lucas',
  'amelia', 'jackson', 'harper', 'aiden', 'evelyn', 'james', 'abigail',
  'ryan', 'emily', 'caleb', 'ella', 'owen', 'elizabeth', 'dylan', 'luna',
  'hunter', 'chloe', 'evan', 'victoria', 'blake', 'grace', 'cole', 'lily',
  'drew', 'zoe', 'miles', 'nora', 'quinn', 'hannah', 'reed', 'claire',
  'sean', 'aurora', 'kyle', 'savannah',
]

const lastNames = [
  'morgan', 'carter', 'cole', 'hayes', 'brooks', 'turner', 'parker',
  'reed', 'price', 'ward', 'bell', 'gray', 'wood', 'james', 'scott',
  'young', 'king', 'wright', 'hall', 'green', 'baker', 'adams', 'cox',
  'clark', 'lewis', 'walker', 'white', 'harris', 'martin', 'thompson',
  'garcia', 'martinez', 'robinson', 'anderson', 'taylor', 'thomas',
  'jackson', 'lee', 'moore', 'wilson', 'allen', 'hill', 'mitchell',
  'nelson', 'roberts', 'edwards', 'campbell', 'evans', 'phillips', 'cook',
]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function generateAlias(domain: string = 'privymail.com'): string {
  const first = pick(firstNames)
  const last = pick(lastNames)
  const useNumber = Math.random() < 0.3
  const num = useNumber ? Math.floor(Math.random() * 90 + 10) : null
  const local = num ? `${first}.${last}${num}` : `${first}.${last}`
  return `${local}@${domain}`
}

export async function generateUniqueAlias(
  domain: string,
  existingAliases: string[]
): Promise<string> {
  const existingSet = new Set(existingAliases)
  let attempts = 0

  while (attempts < 20) {
    const alias = generateAlias(domain)
    if (!existingSet.has(alias)) return alias
    attempts++
  }

  // Force a number suffix on conflict
  const first = pick(firstNames)
  const last = pick(lastNames)
  const num = Math.floor(Math.random() * 900 + 100)
  return `${first}.${last}${num}@${domain}`
}
