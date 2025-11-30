import ContentLoader from "react-content-loader"

function CartSkeleton() {
    const renderSkeletons = Array(4).fill(0).map((_, idx) => (
        <ContentLoader 
        key={idx}
        speed={2}
        width={426}
        height={324}
        viewBox="0 0 426 324"
        backgroundColor="#f3f3f3"
        foregroundColor="#afacac"
      
    >
        <rect x="151" y="172" rx="6" ry="6" width="140" height="28" /> 
        <rect x="200" y="160" rx="0" ry="0" width="0" height="14" /> 
        <rect x="60" y="82" rx="0" ry="0" width="1" height="0" /> 
        <rect x="148" y="89" rx="0" ry="0" width="140" height="16" /> 
        <rect x="149" y="120" rx="0" ry="0" width="140" height="14" /> 
        <rect x="196" y="78" rx="0" ry="0" width="16" height="0" /> 
        <rect x="222" y="153" rx="0" ry="0" width="5" height="0" /> 
        <rect x="3" y="69" rx="7" ry="7" width="128" height="128" />
    </ContentLoader>
    ))
    return renderSkeletons
}

export default CartSkeleton
