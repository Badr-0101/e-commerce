import React from "react"
import ContentLoader from "react-content-loader"

const ProductSkeleton = () => {
    const renderSkeletons = Array(4).fill(0).map((_,idx) => (
        <ContentLoader 
        key={idx}
        speed={2}
        width={426}
        height={324}
        viewBox="0 0 426 324"
        backgroundColor="#f3f3f3"
        foregroundColor="#afacac"
    
    >
        <rect x="172" y="141" rx="0" ry="0" width="76" height="15" /> 
        <rect x="200" y="160" rx="0" ry="0" width="0" height="14" /> 
        <rect x="60" y="82" rx="0" ry="0" width="1" height="0" /> 
        <rect x="172" y="169" rx="0" ry="0" width="82" height="28" /> 
        <rect x="172" y="206" rx="0" ry="0" width="84" height="28" /> 
        <rect x="20" y="257" rx="6" ry="6" width="388" height="40" /> 
        <rect x="196" y="78" rx="0" ry="0" width="16" height="0" /> 
        <rect x="222" y="153" rx="0" ry="0" width="5" height="0" /> 
        <rect x="151" y="26" rx="0" ry="0" width="128" height="128" />
    </ContentLoader>
    ))
    return <div className="grid grid-cols-3 py-17">{renderSkeletons}</div>
}
 


export default ProductSkeleton
