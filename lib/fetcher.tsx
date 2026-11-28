export const fetcher = async (url: string) => {
    const res = await fetch(url)

    if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || 'Failed to fetch data')
    }

    return res.json()
}