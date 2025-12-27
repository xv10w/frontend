import Head from 'next/head'
import { slugify } from '../backend/utils/helpers'
import { fetchInventory } from '../backend/utils/inventoryProvider'
import { DisplaySmall } from '../frontend/components'

export default function Search({ inventory, query }) {
    return (
        <>
            <Head>
                <title>Search Results for "{query}" - Next.js Store</title>
            </Head>
            <div className="pt-10 pb-6 flex flex-col items-center">
                <h2 className="text-4xl mb-3">Search Results</h2>
                <p className="text-gray-600 text-sm">
                    {inventory.length} results found for "{query}"
                </p>
            </div>
            <div className="my-8 flex flex-col lg:flex-row flex-wrap justify-center gap-8">
                {inventory.length > 0 ? (
                    inventory.map((item) => (
                        <DisplaySmall
                            key={item.id}
                            imageSrc={item.image}
                            title={item.name}
                            subtitle={item.categories[0]}
                            link={`/product/${slugify(item.name)}`}
                        />
                    ))
                ) : (
                    <p>No products found.</p>
                )}
            </div>
        </>
    )
}

export async function getServerSideProps(context) {
    const { q } = context.query
    const inventory = await fetchInventory(q)

    return {
        props: {
            inventory,
            query: q || ''
        }
    }
}
