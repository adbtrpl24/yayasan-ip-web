import { redirect } from 'next/navigation'

type Args = {
  params: Promise<{
    pageNumber: string
  }>
}

export default async function PostPageNumberRedirect({ params: paramsPromise }: Args) {
  const { pageNumber = '1' } = await paramsPromise
  redirect(`/berita/page/${pageNumber}`)
}
