import React from "react"
import ContentLoader from "react-content-loader"

const CategorySkeleton  = () => {
  const renderSkeletons = Array.from({ length: 4 }).map((_, idx) => (
    <ContentLoader
      key={idx}
      speed={2}
      width={422.66}
      height={120}
      viewBox="0 0 400 186"
      backgroundColor="#f3f3f3"
      foregroundColor="#afacac"
     
    >
      <rect x="222" y="180" rx="1" ry="1" width="47" height="6" />
      <circle cx="246" cy="77" r="66" />
    </ContentLoader>
  ))

  return <div className="grid grid-cols-3 py-17">{renderSkeletons}</div>
}

export default CategorySkeleton
