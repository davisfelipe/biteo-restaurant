import { ActionHandler } from '@/features/auth/components/ActionHandler'

interface SearchParams {
  mode?: string
  oobCode?: string
}

export default async function ActionPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const mode = params.mode ?? ''
  const oobCode = params.oobCode ?? ''

  return <ActionHandler mode={mode} oobCode={oobCode} />
}
