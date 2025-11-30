import type { Tloading } from "@customTypes/shared.Types"
import { CategorySkeleton , ProductSkeleton ,CartSkeleton,OrdersSkeleton } from "@components/feedback/skeletons/index"
import LottiHandler from "@components/feedback/lottiHandler/lottiHandler"
const skeletonType = {
    product: <ProductSkeleton />,
    Category: <CategorySkeleton />,
    Cart: <CartSkeleton />,
    order:<OrdersSkeleton/>
}
type loadingProps ={
    status: Tloading,
    error: string | null,
    children: React.ReactNode
    type?: keyof typeof skeletonType
}

export const Loading = ({ status, error, children, type = "Category" }: loadingProps) => {
     const LoadingComponent = skeletonType[type]
    if (status === "loading") {
        return LoadingComponent
    } else if (status === "succeeded") {
        return <div>{ children}</div>
    } else {

        return <LottiHandler type={"error"} message={error}  />
    }
}
